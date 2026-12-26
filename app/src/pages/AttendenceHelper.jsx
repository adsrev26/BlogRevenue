import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import VerticleAds from '../components/ui/VerticleAds'


const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';
const AD_DURATION_SEC = 15;
const ATTENDANCE_STORAGE_KEY = 'upwardskills-attendance';

function readAttendanceSession() {
  try {
    const stored = JSON.parse(sessionStorage.getItem(ATTENDANCE_STORAGE_KEY) || '{}');
    return {
      userId: typeof stored.userId === 'string' ? stored.userId : '',
      platform: typeof stored.platform === 'string' ? stored.platform : 'tantra',
      courses: Array.isArray(stored.courses) ? stored.courses : [],
    };
  } catch {
    return { userId: '', platform: 'tantra', courses: [] };
  }
}

function Shell({ children }) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <main className="flex-1 p-4 sm:p-6 lg:p-10 flex flex-col items-center">{children}</main>
    </div>
  );
}

function HomePage({
  platform,
  setPlatform,
  userId,
  setUserId,
  password,
  setPassword,
  error,
  loading,
  onContinue,
}) {
  return (
    <div className="relative my-auto w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-8 shadow-xl">
      {loading && (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center bg-zinc-950/90 backdrop-blur-sm"
          role="status"
          aria-live="polite"
        >
          <div className="flex max-w-xs flex-col items-center px-6 text-center">
            <div className="relative flex h-16 w-16 items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20" />
              <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-indigo-400 border-r-indigo-400" />
              <div className="h-3 w-3 animate-pulse rounded-full bg-indigo-400 shadow-[0_0_18px_rgba(129,140,248,.9)]" />
            </div>
            <p className="mt-5 text-sm font-semibold text-white">Connecting to LMS</p>
            <p className="mt-1 text-xs leading-5 text-zinc-400">
              Signing in and loading your courses. Please keep this page open.
            </p>
          </div>
        </div>
      )}
      <h1 className="text-2xl font-extrabold text-white text-center">Automate LMS</h1>
      <p className="mt-2 text-sm text-zinc-400 text-center">
        Sign in with your LMS User ID and Password to load your courses.
      </p>

      <form onSubmit={onContinue} className="mt-6 space-y-4">

        <div>
          <label htmlFor="userId" className="block text-sm font-medium text-zinc-300 mb-1">
            User ID
          </label>
          <input
            id="userId"
            type="text"
            autoComplete="username"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="Enter LMS User ID"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-zinc-300 mb-1">
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter LMS Password"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        {error && <p className="text-xs text-rose-400">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-500 py-3 text-sm font-semibold text-white hover:bg-indigo-400 disabled:cursor-wait disabled:opacity-70"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" aria-hidden="true" />
              Signing in & Loading Courses...
            </>
          ) : 'Continue'}
        </button>
      </form>
    </div>
  );
}

function CoursesPage({
  platform,
  userId,
  courses,
  courseState,
  overallProgress,
  refreshCountdown,
  lastSyncedAt,
  onContinue,
  onChangeAccount,
}) {
  return (
    <div className="w-full max-w-4xl space-y-6">
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-white">Overall Course Progress</h2>
            <p className="text-xs text-zinc-400">
              Platform: <span className="text-zinc-200">{platform}</span> • User:{' '}
              <span className="font-mono text-zinc-200">{userId}</span>
              {lastSyncedAt ? ` • Last synced: ${lastSyncedAt}` : ''}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {refreshCountdown > 0 && (
              <span className="rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-mono text-indigo-300 border border-indigo-500/30">
                Re-checking in {refreshCountdown}s
              </span>
            )}
            <span className="text-2xl font-extrabold font-mono text-emerald-400">
              {overallProgress}%
            </span>
          </div>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full bg-emerald-500 transition-all duration-500"
            style={{ width: `${Math.min(100, overallProgress)}%` }}
          />
        </div>
      </section>

      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-zinc-200">Courses ({courses.length})</h3>
        <button
          onClick={onChangeAccount}
          className="rounded-lg border border-zinc-700 px-3.5 py-1.5 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
        >
          Change Account
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {courses.map((course) => {
          const st = courseState[course.Coursecode] || {};
          const isBusy = ['ads', 'verifying', 'running'].includes(st.status);
          const isDone = st.status === 'completed';
          const prog = Number(course.CourseProgress) || 0;

          return (
            <div
              key={course.Coursecode}
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-base font-bold text-white">
                    {course.Coursecode} • <span className="font-extrabold">{course.CourseName}</span>
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">
                    Progress: <strong className="text-zinc-200">{prog}%</strong>
                  </div>
                </div>

                <button
                  onClick={() => onContinue(course)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold shrink-0 ${
                    'bg-indigo-500 text-white hover:bg-indigo-400'
                  }`}
                >
                  Continue
                </button>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  className={`h-full transition-all duration-300 ${
                    st.status === 'error'
                      ? 'bg-rose-500'
                      : isDone
                        ? 'bg-emerald-500'
                        : 'bg-blue-500'
                  }`}
                  style={{ width: `${isBusy || isDone ? (st.progress ?? prog) : prog}%` }}
                />
              </div>

              {st.message && (
                <p className="text-xs text-zinc-400">
                  {st.message} {typeof st.progress === 'number' ? `(${st.progress}%)` : ''}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CourseUnitsPage({ courses, unitProgress, onStartUnitAuto, onBack }) {
  const { courseCode } = useParams();
  const course = courses.find((item) => item.Coursecode === decodeURIComponent(courseCode || ''));

  if (!course) {
    return <Navigate to="/attendence/courses" replace />;
  }

  return (
    <div className="w-full max-w-5xl space-y-6">
      
      <button
        type="button"
        onClick={onBack}
        className="rounded-lg border border-zinc-700 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
      >
        ← Back to courses
      </button>
      <header className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">{course.Coursecode}</p>
        <h1 className="mt-1 text-2xl font-bold text-white">{course.CourseName}</h1>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-sm text-zinc-400">Subject progress</p>
          <span className="font-mono text-sm font-bold text-emerald-400">
            {Number(course.CourseProgress) || 0}%
          </span>
        </div>
        <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full bg-emerald-500 transition-all duration-500"
            style={{ width: `${Math.min(100, Number(course.CourseProgress) || 0)}%` }}
          />
        </div>
        <p className="mt-3 text-sm text-zinc-400">14 units available for this course</p>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.from({ length: 14 }, (_, index) => {
          const progress = unitProgress[course.Coursecode]?.[index] || 0;
          const completed = progress === 100;
          return (
            <section key={index} className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase text-zinc-500">Unit {index + 1}</p>
                  <h2 className="mt-1 font-semibold text-white">{course.CourseName} — Unit {index + 1}</h2>
                </div>
                {completed && (
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-lg font-bold text-zinc-950"
                    role="status"
                    aria-label={`Unit ${index + 1} completed`}
                  >
                    ✓
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => onStartUnitAuto(course, index)}
                disabled={progress > 0 && progress < 100}
                className="mt-4 w-full rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400 disabled:cursor-not-allowed disabled:bg-zinc-700"
              >
                {completed ? 'Completed' : progress > 0 ? 'Running...' : 'Auto Complete'}
              </button>
            </section>
          );
        })}
      </div>
    </div>
  );
}

const AttendenceHelper = ()=> {
  const navigate = useNavigate();
  const restoredSession = useMemo(readAttendanceSession, []);
  const [platform, setPlatform] = useState(restoredSession.platform);
  const [userId, setUserId] = useState(restoredSession.userId);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loadingCourses, setLoadingCourses] = useState(false);

  const [courses, setCourses] = useState(restoredSession.courses);
  const [courseState, setCourseState] = useState({});
  const [refreshCountdown, setRefreshCountdown] = useState(0);
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [popup, setPopup] = useState(null);
  const [unitProgress, setUnitProgress] = useState({});
  const [closeConfirm, setCloseConfirm] = useState(false);

  const [adModal, setAdModal] = useState({
    open: false,
    course: null,
    adIndex: 1,
    secondsLeft: AD_DURATION_SEC,
    unitIndex: null,
    renderPayload: null,
  });

  const requestCloseAd = () => setCloseConfirm(true);

  const confirmCloseAd = () => {
    const courseCode = adModal.course?.Coursecode;
    const unitIndex = adModal.unitIndex;

    if (courseCode) {
      if (unitIndex !== null) setUnitPatch(courseCode, unitIndex, 0);
      setCoursePatch(courseCode, { status: 'idle', progress: 0, message: '' });
    }
    setAdModal({ open: false, course: null, adIndex: 1, secondsLeft: 0, unitIndex: null, renderPayload: null });
    setCloseConfirm(false);
  };

  const recheckTimerRef = useRef(null);
  const countdownRef = useRef(null);

  useEffect(() => {
    if (!courses.length) return;
    sessionStorage.setItem(ATTENDANCE_STORAGE_KEY, JSON.stringify({
      userId: userId.trim(),
      platform,
      courses,
    }));
  }, [courses, platform, userId]);

  useEffect(() => {
    if (!courses.length) {
      sessionStorage.removeItem(ATTENDANCE_STORAGE_KEY);
    }
  }, [courses]);

  const fetchCourses = async (creds = { userId, password, platform }) => {
    setLoadingCourses(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/courses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userid: creds.userId.trim(),
          password: creds.password,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) {
        setError(data.message || data.error || `Failed to load courses (${res.status})`);
        return false;
      }
      setCourses(Array.isArray(data.courses) ? data.courses : []);
      sessionStorage.setItem(ATTENDANCE_STORAGE_KEY, JSON.stringify({
        userId: creds.userId.trim(),
        platform: creds.platform,
        courses: Array.isArray(data.courses) ? data.courses : [],
      }));
      setLastSyncedAt(new Date().toLocaleTimeString());
      return true;
    } catch (err) {
      setError(err?.message || `Cannot reach ${API_BASE}`);
      return false;
    } finally {
      setLoadingCourses(false);
    }
  };

  const handleLogout = async () => {
    clearTimeout(recheckTimerRef.current);
    clearInterval(countdownRef.current);
    setRefreshCountdown(0);

    if (userId.trim() && password) {
      try {
        await fetch(`${API_BASE}/logout`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userid: userId.trim(),
            password,
          }),
        });
      } catch {
        // Proceed with local cleanup even if backend is unreachable
      }
    }

    setCourses([]);
    setCourseState({});
    sessionStorage.removeItem(ATTENDANCE_STORAGE_KEY);
    setPassword('');
    setLastSyncedAt(null);
    navigate('/attendence');
  };

  const scheduleRecheckIn10s = () => {
    clearTimeout(recheckTimerRef.current);
    clearInterval(countdownRef.current);
    setRefreshCountdown(10);

    countdownRef.current = setInterval(() => {
      setRefreshCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    recheckTimerRef.current = setTimeout(() => {
      fetchCourses();
    }, 10000);
  };

  useEffect(() => {
    return () => {
      clearTimeout(recheckTimerRef.current);
      clearInterval(countdownRef.current);
    };
  }, []);

  useEffect(() => {
    if (!adModal.open) return;
    const id = setInterval(() => {
      setAdModal((prev) => ({
        ...prev,
        secondsLeft: prev.secondsLeft > 1 ? prev.secondsLeft - 1 : 0,
      }));
    }, 1000);
    return () => clearInterval(id);
  }, [adModal.open, adModal.adIndex]);

  const handleContinue = async (e) => {
    e.preventDefault();
    if (!userId.trim() || !password) {
      setError('Enter both your User ID and Password.');
      return;
    }
    const ok = await fetchCourses({ userId, password, platform });
    if (ok) navigate('/attendence/courses');
  };

  const overallProgress = useMemo(() => {
    if (!courses.length) return 0;
    const sum = courses.reduce((acc, c) => acc + (Number(c.CourseProgress) || 0), 0);
    return Number((sum / courses.length).toFixed(1));
  }, [courses]);

  const setCoursePatch = (code, patch) => {
    setCourseState((prev) => ({
      ...prev,
      [code]: { ...(prev[code] || {}), ...patch },
    }));
  };

  const setUnitPatch = (courseCode, unitIndex, progress) => {
    if (unitIndex === null) return;
    setUnitProgress((prev) => ({
      ...prev,
      [courseCode]: {
        ...(prev[courseCode] || {}),
        [unitIndex]: progress,
      },
    }));
  };

  const startCourseAuto = (course, unitIndex = null) => {
    if (!password) {
      setPopup('For security, re-enter your password before starting course automation.');
      navigate('/attendence');
      return;
    }
    const semester = Number(course.Semester ?? course.semester ?? 1) || 1;
    const unit = unitIndex !== null ? unitIndex + 1 : 1;
    const renderPayload = {
      semester,
      course_code: course.Coursecode || '',
      unit,
    };
    if (unitIndex !== null) setUnitPatch(course.Coursecode, unitIndex, 10);
    setCoursePatch(course.Coursecode, {
      status: 'ads',
      progress: 10,
      message: 'Watching video ad (1/1)...',
    });
    setAdModal({ open: true, course, adIndex: 1, secondsLeft: AD_DURATION_SEC, unitIndex, renderPayload });
  };

  const handleAdContinue = async () => {
    const { course, secondsLeft, unitIndex, renderPayload } = adModal;
    if (secondsLeft > 0 || !course) return;
    const code = course.Coursecode;

    setAdModal({ open: false, course: null, adIndex: 1, secondsLeft: 0, unitIndex: null, renderPayload: null });
    setCoursePatch(code, { status: 'verifying', progress: 40, message: 'Rendering video...' });

    try {
      const refreshRes = await fetch(`${API_BASE}/refresh-token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(renderPayload),
      });
      const refreshData = await refreshRes.json().catch(() => ({}));
      if (!refreshRes.ok || !refreshData.token) {
        setCoursePatch(code, {
          status: 'error',
          progress: 0,
          message: refreshData.message || `Token refresh failed (${refreshRes.status})`,
        });
        return;
      }

      const verifyRes = await fetch(`${API_BASE}/verify-token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...renderPayload, token: refreshData.token }),
      });
      const verifyData = await verifyRes.json().catch(() => ({}));
      if (!verifyRes.ok || !verifyData.verified) {
        setCoursePatch(code, {
          status: 'error',
          progress: 0,
          message: verifyData.message || `Token verification failed (${verifyRes.status})`,
        });
        return;
      }

      const renderRequestBody = JSON.stringify({ ...renderPayload, token: refreshData.token });
      console.debug('/render-video request', renderRequestBody);
      const renderRes = await fetch(`${API_BASE}/render-video`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-User-Id': userId.trim(),
        },
        body: renderRequestBody,
      });
      const renderData = await renderRes.json().catch(() => ({}));
      if (!renderRes.ok || renderData.success === false) {
        setCoursePatch(code, {
          status: 'error',
          progress: 0,
          message: renderData.message || renderData.error || `Video render failed (${renderRes.status})`,
        });
        return;
      }
    } catch (err) {
      setCoursePatch(code, {
        status: 'error',
        progress: 0,
        message: err?.message || 'Video render request failed',
      });
      return;
    }

    setCoursePatch(code, {
      status: 'completed',
      progress: 100,
      message: 'Completed — re-checking bar in 10s...',
    });
    if (unitIndex !== null) setUnitPatch(code, unitIndex, 100);
    setPopup(`Successfully completed ${code} • ${course.CourseName}`);
    scheduleRecheckIn10s();
  };

  return (

    <Shell>
      
      
      {popup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-emerald-500/40 bg-zinc-900 p-6 text-center shadow-2xl">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 text-2xl font-bold">
              ✓
            </div>
            <h3 className="text-lg font-bold text-white">Successfully Complete</h3>
            <p className="mt-1.5 text-sm text-zinc-300">{popup}</p>
            <button
              onClick={() => setPopup(null)}
              className="mt-5 w-full rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {adModal.open && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-zinc-800 bg-zinc-900 p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase text-indigo-400">
                Video Ad 1 of 1 — {adModal.course?.Coursecode}
              </span>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs font-mono">
                  {adModal.secondsLeft > 0 ? `${adModal.secondsLeft}s` : 'Ready'}
                </span>
                <button
                  type="button"
                  onClick={requestCloseAd}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-700 text-xl leading-none text-zinc-300 hover:border-zinc-500 hover:bg-zinc-800 hover:text-white"
                  aria-label="Close advertisement"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-zinc-700 bg-zinc-950 text-sm text-zinc-400">
              Video Ad Slot #1
            </div>
            <button
              disabled={adModal.secondsLeft > 0}
              onClick={handleAdContinue}
              className="w-full rounded-lg bg-indigo-500 py-3 text-sm font-semibold text-white hover:bg-indigo-400 disabled:bg-zinc-800 disabled:text-zinc-500"
            >
              {adModal.secondsLeft > 0
                ? `Wait ${adModal.secondsLeft}s...`
                : 'AUTO COMPLETE'}
            </button>
          </div>
        </div>
      )}

      {closeConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4">
          <div
            className="w-full max-w-sm rounded-2xl border border-amber-500/40 bg-zinc-900 p-6 text-center shadow-2xl"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="close-ad-title"
            aria-describedby="close-ad-description"
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/15 text-2xl text-amber-400">
              !
            </div>
            <h3 id="close-ad-title" className="text-lg font-bold text-white">Close advertisement?</h3>
            <p id="close-ad-description" className="mt-2 text-sm leading-6 text-zinc-300">
              If you close now, you will lose this reward and the unit completion will not be processed.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setCloseConfirm(false)}
                className="rounded-lg border border-zinc-700 px-4 py-2.5 text-sm font-semibold text-zinc-200 hover:bg-zinc-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmCloseAd}
                className="rounded-lg bg-rose-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-400"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      <Routes>
        <Route
          index
          element={
            <HomePage
              platform={platform}
              setPlatform={setPlatform}
              userId={userId}
              setUserId={setUserId}
              password={password}
              setPassword={setPassword}
              error={error}
              loading={loadingCourses}
              onContinue={handleContinue}
            />
          }
        />
        <Route
          path="courses"
          element={
            courses.length ? (
              <CoursesPage
                platform={platform}
                userId={userId}
                courses={courses}
                courseState={courseState}
                overallProgress={overallProgress}
                refreshCountdown={refreshCountdown}
                lastSyncedAt={lastSyncedAt}
                onContinue={(course) => navigate(`/attendence/courses/${encodeURIComponent(course.Coursecode)}`)}
                onChangeAccount={handleLogout}
              />
            ) : (
              <Navigate to="/attendence" replace />
            )
          }
        />
        
        <Route
          path="courses/:courseCode"
          element={
            <CourseUnitsPage
              courses={courses}
              unitProgress={unitProgress}
              onStartUnitAuto={startCourseAuto}
              onBack={() => navigate('/attendence/courses')}
            />
          }
        />
        <Route path="*" element={<Navigate to="/attendence" replace />} />
      </Routes>
    </Shell>
  );
}


export default AttendenceHelper