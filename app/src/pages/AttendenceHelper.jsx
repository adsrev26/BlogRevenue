import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { SiteHeader } from '../App'


const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';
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

function getCourseCode(course) {
  return String(
    course?.Coursecode ||
    course?.CourseCode ||
    course?.course_code ||
    course?.courseCode ||
    ''
  ).trim();
}

function Shell({ children }) {
  return (
    <div className="attendance-shell min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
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
<>
    <SiteHeader dark />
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
            <p className="mt-5 text-sm font-semibold text-white">Checking LMS access</p>
            <p className="mt-1 text-xs leading-5 text-zinc-400">
              Signing in and retrieving course details. Keep this page open until the request finishes.
            </p>
          </div>
        </div>
      )}
      <h1 className="text-2xl font-extrabold text-white text-center">LMS Attendance Dashboard</h1>
      <p className="mt-2 text-sm text-zinc-400 text-center">
        Enter your LMS credentials to load the courses and units available to this account.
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
    </>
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

function CourseUnitsPage({ courses, unitProgress, courseState, onStartUnitAuto, onBack }) {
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
          const courseStatus = courseState[course.Coursecode] || {};
          const processing = courseStatus.status === 'verifying' && courseStatus.unitIndex === index;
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
                disabled={processing || (progress > 0 && progress < 100)}
                className={`mt-4 w-full rounded-lg px-4 py-2 text-sm font-semibold text-white ${
                  processing
                    ? 'attendance-processing-stripe cursor-wait'
                    : 'bg-indigo-500 hover:bg-indigo-400 disabled:cursor-not-allowed disabled:bg-zinc-700'
                }`}
              >
                {completed ? 'Completed' : processing ? 'Processing...' : progress > 0 ? 'Running...' : 'Auto Complete'}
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
  const [adModal, setAdModal] = useState(null);
  const [adAreaHovered, setAdAreaHovered] = useState(false);
  const [adWaitPhase, setAdWaitPhase] = useState('waiting');
  const [adWaitSeconds, setAdWaitSeconds] = useState(20);
  const adContainerRef = useRef(null);
  const adAreaHoveredRef = useRef(false);
  const adInteractionPendingRef = useRef(false);
  const mobileAutoStartedRef = useRef(false);
  const adWaitPhaseRef = useRef('waiting');
  const recheckTimerRef = useRef(null);
  const countdownRef = useRef(null);

  const isMobileViewport = () => window.matchMedia('(max-width: 767px)').matches;

  const startAdCountdown = () => {
    if (adWaitPhaseRef.current !== 'waiting') return;
    adWaitPhaseRef.current = 'counting';
    setAdWaitPhase('counting');
    setAdWaitSeconds(10);
  };

  const adClickKey = (courseCode, unitIndex) =>
    `attendance-ad-click:${courseCode}:${unitIndex === null ? 'course' : unitIndex + 1}`;

  const getAdClick = (courseCode, unitIndex) => {
    try {
      const stored = JSON.parse(localStorage.getItem(adClickKey(courseCode, unitIndex)) || '{}');
      return stored.clicked === true;
    } catch {
      return false;
    }
  };

  const saveAdClick = (courseCode, unitIndex) => {
    localStorage.setItem(adClickKey(courseCode, unitIndex), JSON.stringify({
      clicked: true,
      courseCode,
      unit: unitIndex === null ? null : unitIndex + 1,
      clickedAt: new Date().toISOString(),
    }));
  };

  const removeAdClick = (courseCode, unitIndex) => {
    localStorage.removeItem(adClickKey(courseCode, unitIndex));
  };

  useEffect(() => {
    if (!adModal) return undefined;
    const container = adContainerRef.current;
    if (!container) return undefined;

    adAreaHoveredRef.current = false;
    adInteractionPendingRef.current = false;
    setAdAreaHovered(false);
    container.replaceChildren();
    window.atOptions = {
      key: '81e27406fc344b1c99568808a4caf206',
      format: 'iframe',
      height: 250,
      width: 300,
      params: {},
    };

    const optionsScript = document.createElement('script');
    optionsScript.textContent = `
      atOptions = {
        'key': '81e27406fc344b1c99568808a4caf206',
        'format': 'iframe',
        'height': 250,
        'width': 300,
        'params': {}
      };
    `;
    container.appendChild(optionsScript);
    const adScript = document.createElement('script');
    adScript.setAttribute('data-cfasync', 'false');
    adScript.src = 'https://bauval.org/22/81e27406fc344b1c99568808a4caf206';
    container.appendChild(adScript);

    const handleBlur = () => {
      if (adAreaHoveredRef.current) {
        adInteractionPendingRef.current = true;
        startAdCountdown();
      }
    };
    const handleFocus = () => {
      if (adInteractionPendingRef.current) {
        adInteractionPendingRef.current = false;
      }
    };
    const handleVisibility = () => {
      if (document.hidden && adAreaHoveredRef.current) {
        adInteractionPendingRef.current = true;
        startAdCountdown();
      } else if (!document.hidden && adInteractionPendingRef.current) {
        adInteractionPendingRef.current = false;
      }
    };

    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      container.replaceChildren();
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [adModal?.course?.Coursecode, adModal?.unitIndex]);

  useEffect(() => {
    document.title = 'LMS Attendance Dashboard'
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute(
      'content',
      'Sign in to an available LMS account, review course progress and units, and use the attendance dashboard without unrelated resources.',
    )
  }, [])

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
        const message = String(data.message || data.error || '').toLowerCase();
        const unsupported = /unsupported|not supported|lms not available|lms unavailable|platform/.test(message);
        const alertMessage = unsupported
          ? 'LMS not supported.'
          : 'Invalid credentials.';
        setError(alertMessage);
        window.alert(alertMessage);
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
    } catch {
      const alertMessage = 'LMS not supported or server unavailable.';
      setError(alertMessage);
      window.alert(alertMessage);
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

    adWaitPhaseRef.current = 'waiting';
    setAdWaitPhase('waiting');
    setAdWaitSeconds(20);
    mobileAutoStartedRef.current = false;
    setAdModal({ course, unitIndex, renderPayload, clicked: false });
  };

  const confirmAdClick = () => {
    if (!adModal || adModal.clicked) return;
    const { course, unitIndex, renderPayload } = adModal;
    saveAdClick(course.Coursecode, unitIndex);
    setAdModal((current) => current ? { ...current, clicked: true } : current);
    window.setTimeout(() => {
      setAdModal(null);
      if (unitIndex !== null) setUnitPatch(course.Coursecode, unitIndex, 20);
      setCoursePatch(course.Coursecode, {
        status: 'verifying',
        unitIndex,
        progress: 40,
        message: 'Processing...',
      });
      handleCourseContinue(course, unitIndex, renderPayload);
    }, 350);
  };

  const handleCourseContinue = async (course, unitIndex, renderPayload) => {
    if (!course) return;
    const code = course.Coursecode;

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
    removeAdClick(code, unitIndex);
    if (unitIndex !== null) setUnitPatch(code, unitIndex, 100);
    setPopup(`Successfully completed ${code} • ${course.CourseName}`);
    scheduleRecheckIn10s();
  };

  useEffect(() => {
    if (!adModal) return undefined;

    const timer = window.setInterval(() => {
      if (adWaitPhaseRef.current === 'waiting') {
        setAdWaitSeconds((current) => {
          if (current <= 1) {
            adWaitPhaseRef.current = 'counting';
            setAdWaitPhase('counting');
            return 10;
          }
          return current - 1;
        });
        return;
      }

      setAdWaitSeconds((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [adModal]);

  useEffect(() => {
    if (
      !adModal ||
      adWaitPhase !== 'counting' ||
      adWaitSeconds > 0 ||
      mobileAutoStartedRef.current
    ) return;

    mobileAutoStartedRef.current = true;
    const { course, unitIndex, renderPayload } = adModal;
    setAdModal(null);
    if (unitIndex !== null) setUnitPatch(course.Coursecode, unitIndex, 10);
    setCoursePatch(course.Coursecode, {
      status: 'verifying',
      unitIndex,
      progress: 40,
      message: 'Processing...',
    });
    handleCourseContinue(course, unitIndex, renderPayload);
  }, [adModal, adWaitPhase, adWaitSeconds]);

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

      {adModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-md rounded-2xl border border-zinc-700 bg-zinc-900 p-5 text-center shadow-2xl">
            <span className='font-bold'>Click Here👇👇👇</span>
            <div className="attendance-ad-status-row">
              <p className="attendance-ad-course">
                {getCourseCode(adModal.course) || 'Course'}
                {adModal.unitIndex !== null ? ` • Unit ${adModal.unitIndex + 1}` : ''}
              </p>
              {adWaitPhase === 'counting' && (
                <div key={adWaitSeconds} className="attendance-ad-counter" aria-label={`${adWaitSeconds} seconds remaining`}>
                  {adWaitSeconds}
                </div>
              )}
            </div>
            <div
              ref={adContainerRef}
              aria-label="Advertisement"
              onMouseEnter={() => {
                adAreaHoveredRef.current = false;
                setAdAreaHovered(false);
              }}
              onMouseLeave={() => {
                adAreaHoveredRef.current = true;
                setAdAreaHovered(true);
              }}
              className="mx-auto mt-4 flex h-[250px] w-[300px] max-w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-dashed border-zinc-600 bg-white"
            />
            <div className="attendance-ad-instruction mt-4 text-center">
              <p className='text-red-500'>*Click on the <span className='font-bold'>above Ads</span> to start counter</p>
              <p>if not start wait 30 seconds</p>
            </div>
            {adWaitPhase === 'waiting' && (
              <div className="attendance-ad-loader mt-3" aria-label="Waiting for ad counter">
                <span />
                <span />
                <span />
              </div>
            )}
            <button
              type="button"
              onClick={() => setAdModal(null)}
              className="mt-4 rounded-lg border border-zinc-700 px-4 py-2 text-sm font-semibold text-zinc-300 hover:bg-zinc-800"
            >
              Cancel
            </button>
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
              courseState={courseState}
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