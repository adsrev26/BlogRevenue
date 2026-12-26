from concurrent.futures import ThreadPoolExecutor
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs
import requests
import threading
import traceback
import json
import os
import hmac
import hashlib
import secrets
import time


BASE_URL = "https://lms.lpuonline.com"
HOST = "0.0.0.0"
PORT = 8000

# Session TTL (seconds) and cleanup cadence
SESSION_TTL_SECONDS = int(os.environ.get("SESSION_TTL_SECONDS", 1800))
CLEANUP_INTERVAL_SECONDS = 60

# Separate sessions for every LMS user
sessions = {}

# Locks for thread safety
manager_lock = threading.RLock()
user_locks = {}

# Never store plaintext passwords
SESSION_SECRET = os.environ.get(
    "SESSION_SECRET"
) or secrets.token_hex(32)

# Thread pool
executor = ThreadPoolExecutor(max_workers=20)

USER_AGENT = (
    "Mozilla/5.0 (Linux; Android 16; Pixel 10) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/159.0.0.0 Mobile Safari/537.36"
)


# =====================================================
# SESSION STATE
# =====================================================

class SessionState:

    def __init__(self, authenticated_session, fingerprint):

        self.session = authenticated_session
        self.fingerprint = fingerprint
        self.lock = threading.RLock()
        now = time.monotonic()
        self.created_at = now
        self.last_used = now

    def touch(self):
        self.last_used = time.monotonic()

    def is_expired(self, ttl=SESSION_TTL_SECONDS):
        return (time.monotonic() - self.last_used) > ttl


def get_user_lock(userid):

    with manager_lock:

        if userid not in user_locks:
            user_locks[userid] = threading.Lock()

        return user_locks[userid]


def password_fingerprint(userid, password):

    message = f"{userid}\0{password}".encode()

    return hmac.new(
        SESSION_SECRET.encode(),
        message,
        hashlib.sha256
    ).hexdigest()


def evict_expired_sessions():

    expired = []

    with manager_lock:
        for uid, state in list(sessions.items()):
            if state.is_expired():
                expired.append((uid, sessions.pop(uid)))

    for uid, state in expired:
        try:
            with state.lock:
                state.session.close()
            print(f"Evicted expired session for user: {uid}")
        except Exception as e:
            print(f"Error closing expired session for {uid}: {e}")


def start_session_reaper(stop_event):

    def _run():
        while not stop_event.wait(CLEANUP_INTERVAL_SECONDS):
            evict_expired_sessions()

    t = threading.Thread(target=_run, daemon=True, name="session-reaper")
    t.start()
    return t


# =====================================================
# LOGIN / COOKIE FINDER
# =====================================================

def cookiefinder(userid, password):

    evict_expired_sessions()

    fingerprint = password_fingerprint(userid, password)
    user_lock = get_user_lock(userid)

    with user_lock:

        with manager_lock:
            existing = sessions.get(userid)

        if existing is not None and existing.is_expired():
            with manager_lock:
                sessions.pop(userid, None)
            with existing.lock:
                existing.session.close()
            existing = None

        if existing is not None:

            if not hmac.compare_digest(
                existing.fingerprint,
                fingerprint
            ):
                raise PermissionError(
                    "Different credentials already have an active session. "
                    "Logout first."
                )

            existing.touch()
            print(f"Reusing session for user: {userid}")
            return existing

        s = requests.Session()

        base_headers = {
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/jxl,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
            "Accept-Encoding": "gzip, deflate, br, zstd",
            "Accept-Language": "en-IN,en-GB;q=0.9,en-US;q=0.8,en;q=0.7",
            "Cache-Control": "no-cache",
            "Pragma": "no-cache",
            "Upgrade-Insecure-Requests": "1",
            "User-Agent": USER_AGENT,
        }

        login_headers = {
            **base_headers,
            "Content-Type": "application/x-www-form-urlencoded",
            "Origin": BASE_URL,
            "Referer": BASE_URL + "/",
            # Keep cf_clearance out of production if possible; rotate when needed
            "Cookie": "cf_clearance=CgX2Hi8ybpR7JL0eoluYIaMLpfzXoqWy1qjDh_nqteAxpGZ0h3NrqO3WBE_zLCktl3QQ4sU6SogAbpy_N3adW2mtrBDn2FoGCHpmN8yxStGKVVLZU_hxmvUakV8kpOiRrlT9gd5pwiy2UK2oyVpXCd_v10Hi3JCcGICfI0BAPMf_-IJ6myOQnLmIzN3hZ4DiFxjKkTLaSWg-vOV-YdwFSgUcvVSjXf3wUiuItUSDEtkjehmn39Fbkc584pkV9K4Oc-Lszat64OfOuUQyB3C-nWUvenp1KlZTo_wF3axN1qM0o5FsKHTKro0A_VHoFgUhFXn1iHWbE4pae4TfAj7teDYubAxPGci1zXXATwkPZQhO6o0n13nyb-6eUbysSQp3ejG_7XEYa0VoIz8im05T6pkG2rkedhuL_IJumQFMbUhWxCNRz0lGq_3wmCNUClJBGQC0FyzwHTX43peAk3UYQPII50oANc-cnXi7UELC58TPWPr4WuqkBgIQLNE6D3LXCQUCV7g089vftTH014Jj40_MX-g2S-zlSZax7l8ktIAEuwg7; _ga_QY7HEVPX7X=GS2.1.s1797929857$o37$g0$t1797929879$j38$l0$h0",
        }

        try:

            response = s.get(
                BASE_URL + "/",
                headers=base_headers,
                timeout=20
            )
            response.raise_for_status()
            print(f"Initial page: {response.status_code}")

            data = {
                "returnUrl": "",
                "source": "i",
                "username": userid,
                "password": password
            }

            response = s.post(
                BASE_URL + "/",
                headers=login_headers,
                data=data,
                allow_redirects=True,
                timeout=30
            )
            response.raise_for_status()
            print(f"Login response: {response.status_code} | URL: {response.url}")

            dashboard_headers = {
                **base_headers,
                "Referer": BASE_URL + "/",
            }

            response = s.get(
                BASE_URL + "/Dashboard",
                headers=dashboard_headers,
                allow_redirects=True,
                timeout=30
            )
            response.raise_for_status()
            print(f"Dashboard response: {response.status_code} | URL: {response.url}")

            state = SessionState(s, fingerprint)

            with manager_lock:
                sessions[userid] = state

            print(f"Session created for user: {userid}")
            return state

        except Exception:
            s.close()
            raise


# =====================================================
# COMMON API REQUEST
# =====================================================

def api_request(userid, method, endpoint, **kwargs):

    with manager_lock:
        state = sessions.get(userid)

    if state is None or state.is_expired():
        raise RuntimeError("User session not initialized or expired")

    if not endpoint.startswith("/"):
        raise ValueError("Invalid endpoint")

    with state.lock:
        state.touch()
        response = state.session.request(
            method,
            BASE_URL + endpoint,
            timeout=30,
            **kwargs
        )
        print(f"User: {userid} | {method} {endpoint} | Status: {response.status_code}")
        return response


# =====================================================
# COURSES API
# =====================================================

def getcourseinfo(userid):

    headers = {
        "Accept": "application/json, text/javascript, */*; q=0.01",
        "Cache-Control": "no-cache",
        "Pragma": "no-cache",
        "Referer": BASE_URL + "/Dashboard",
        "User-Agent": USER_AGENT,
        "X-Requested-With": "XMLHttpRequest"
    }

    response = api_request(userid, "GET", "/api/webapi/GetStudentCourses", headers=headers)

    if not response.ok:
        return {
            "success": False,
            "status_code": response.status_code,
            "message": "LMS course API error",
            "response": response.text[:1000]
        }

    try:
        result = response.json()
    except ValueError:
        return {"success": False, "message": "Invalid JSON response"}

    if isinstance(result, list):
        return {
            "success": True,
            "userid": userid,
            "total_courses": len(result),
            "courses": result
        }

    return {
        "success": False,
        "message": "Invalid course response",
        "data": result
    }


# =====================================================
# DASHBOARD API
# =====================================================

def get_dashboard(userid):

    response = api_request(
        userid,
        "GET",
        "/Dashboard",
        headers={
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/jxl,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
            "Accept-Language": "en-IN,en-GB;q=0.9,en-US;q=0.8,en;q=0.7",
            "Cache-Control": "no-cache",
            "Pragma": "no-cache",
            "Referer": BASE_URL + "/",
            "Upgrade-Insecure-Requests": "1",
            "User-Agent": USER_AGENT,
        }
    )

    return {
        "success": response.ok,
        "status_code": response.status_code,
        "final_url": response.url
    }


# =====================================================
# LOGOUT
# =====================================================

def logout_user(userid):

    user_lock = get_user_lock(userid)

    with user_lock:
        with manager_lock:
            state = sessions.pop(userid, None)

        if state:
            with state.lock:
                state.session.close()
            print(f"Session closed for user: {userid}")
            return True

        return False


# =====================================================
# HTTP SERVER
# =====================================================

class RequestHandler(BaseHTTPRequestHandler):

    def log_message(self, format, *args):
        # Keep stdout clean; explicit errors are logged below
        return

    def send_cors_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Access-Control-Max-Age", "86400")

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_cors_headers()
        self.end_headers()

    def send_json(self, status, data):
        output = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_cors_headers()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(output)))
        self.end_headers()
        self.wfile.write(output)

    def read_request_data(self):
        raw_length = self.headers.get("Content-Length")
        if raw_length is None:
            raise ValueError("Missing Content-Length header")

        try:
            length = int(raw_length)
        except ValueError:
            raise ValueError(f"Invalid Content-Length header: {raw_length!r}")

        if length <= 0 or length > 10000:
            raise ValueError(f"Invalid request size: {length}")

        raw_bytes = self.rfile.read(length)
        try:
            raw = raw_bytes.decode("utf-8")
        except UnicodeDecodeError as e:
            raise ValueError(f"Invalid UTF-8 body: {e}")

        content_type = self.headers.get("Content-Type", "").lower()

        if "application/json" in content_type:
            try:
                data = json.loads(raw)
            except json.JSONDecodeError as e:
                raise ValueError(f"Malformed JSON: {e}")
        elif "application/x-www-form-urlencoded" in content_type:
            parsed = parse_qs(raw, keep_blank_values=True)
            data = {k: v[0] for k, v in parsed.items()}
        else:
            raise ValueError(f"Unsupported Content-Type: {content_type!r}")

        if not isinstance(data, dict):
            raise ValueError("Expected JSON object")

        return data

    def do_GET(self):
        path = urlparse(self.path).path

        if path == "/health":
            evict_expired_sessions()
            with manager_lock:
                count = len(sessions)

            self.send_json(200, {
                "success": True,
                "server": "running",
                "active_sessions": count,
                "session_ttl_seconds": SESSION_TTL_SECONDS
            })
        else:
            self.send_json(404, {
                "success": False,
                "message": "Endpoint not found"
            })

    def do_POST(self):
        try:
            path = urlparse(self.path).path
            allowed = ("/courses", "/dashboard", "/logout")

            if path not in allowed:
                self.send_json(404, {
                    "success": False,
                    "message": "Endpoint not found"
                })
                return

            data = self.read_request_data()

            userid = str(data.get("userid", "")).strip()
            password = data.get("password", "")

            if not userid or not isinstance(password, str) or not password:
                print(f"[400] {path} from {self.client_address}: missing userid or password")
                self.send_json(400, {
                    "success": False,
                    "message": "Userid and password required"
                })
                return

            cookiefinder(userid, password)

            if path == "/logout":
                logout_user(userid)
                result = {"success": True, "message": "User logged out"}
            elif path == "/courses":
                result = executor.submit(getcourseinfo, userid).result(timeout=60)
            elif path == "/dashboard":
                result = executor.submit(get_dashboard, userid).result(timeout=60)

            status = 200 if result.get("success") else 502
            self.send_json(status, result)

        except PermissionError as e:
            print(f"[401] {self.path} from {self.client_address}: {e}")
            self.send_json(401, {"success": False, "message": str(e)})

        except ValueError as e:
            print(f"[400] {self.path} from {self.client_address}: {e}")
            self.send_json(400, {"success": False, "message": str(e)})

        except Exception as e:
            print(f"[500] {self.path} from {self.client_address}: {e}")
            print(traceback.format_exc())
            self.send_json(500, {"success": False, "message": str(e)})


# =====================================================
# START SERVER
# =====================================================

def main():
    stop_event = threading.Event()
    start_session_reaper(stop_event)

    server = ThreadingHTTPServer((HOST, PORT), RequestHandler)

    print("=" * 45)
    print("LPU MULTI-USER API SERVER")
    print("=" * 45)
    print(f"Server: http://localhost:{PORT}")
    print(f"Session TTL: {SESSION_TTL_SECONDS}s")
    print("POST /courses")
    print("POST /dashboard")
    print("POST /logout")
    print("GET  /health")
    print("=" * 45)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("Shutting down...")
    finally:
        stop_event.set()
        server.server_close()
        executor.shutdown(wait=True)

        with manager_lock:
            active_sessions = list(sessions.values())
            sessions.clear()

        for state in active_sessions:
            with state.lock:
                state.session.close()


if __name__ == "__main__":
    main()