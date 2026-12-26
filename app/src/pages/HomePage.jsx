import React from 'react'
import { Link } from 'react-router-dom'
import { SiteHeader } from '../App'

const services = [
  {
    number: '01',
    title: 'MCQ Practice',
    text: 'Structured subject assessments with instant marking and answer review.',
    to: '/mcq',
    tag: 'Assessments',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'E-book Library',
    text: 'Focused guides and reference books available for quick download.',
    to: '/ebooks',
    tag: 'Resources',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Attendance Helper',
    text: 'Organize course attendance workflows from one simple dashboard.',
    to: '/attendence',
    tag: 'Automation',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Stories & Insights',
    text: 'Read practical stories, technology explainers, and cybersecurity updates.',
    to: '/blog',
    tag: 'Articles',
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
      </svg>
    ),
  },
]

const stats = [
  { value: '4', label: 'Learning destinations' },
  { value: '300+', label: 'MCQ opportunities' },
  { value: '1', label: 'Focused workspace' },
]

export default function HomePage() {
  React.useEffect(() => {
    document.title = 'Learning Hub | MCQ Practice, E-books, Attendance & Technology Stories'
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute(
      'content',
      'Practice subject MCQs, download e-books, use attendance tools, and read technology and cybersecurity stories.'
    )
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `${window.location.origin}/`)
  }, [])

  return (
    <div className="home-page-light min-h-screen overflow-x-clip bg-zinc-950 text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-200">
      <SiteHeader dark />

      <main className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Hero */}
        <section className="relative flex flex-col items-center justify-center py-24 text-center sm:py-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[320px] w-full max-w-[720px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-[120px] sm:h-[420px]"
          />

          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1 text-xs font-medium tracking-wide text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
            Learn. Practice. Build.
          </span>

          <h1 className="mt-7 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
            Everything you need to keep moving{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
              forward.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            One focused place for assessments, e-books, attendance tools, and useful stories across
            technology and cybersecurity.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/mcq"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400 active:scale-[0.98]"
            >
              Explore MCQs
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              to="/ebooks"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900 hover:text-white"
            >
              Browse e-books
            </Link>
          </div>
        </section>

        {/* Services Grid */}
        <section className="border-t border-zinc-800/80 py-20">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
                Our services
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Tools for focused learning
              </h2>
            </div>
            <p className="max-w-sm text-sm text-zinc-400">
              Jump straight into the tool you need without clutter or extra setup.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Link
                key={service.number}
                to={service.to}
                className="group relative flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-6 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:bg-zinc-900"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-indigo-400 transition group-hover:border-indigo-500/40 group-hover:bg-indigo-500/10">
                      {service.icon}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">{service.number}</span>
                  </div>

                  <p className="mt-5 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                    {service.tag}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{service.text}</p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-indigo-400 transition group-hover:text-indigo-300">
                  <span>Open service</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Stats / Momentum */}
        <section className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-md">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
                Built for momentum
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Learn a little. Practice often. Improve steadily.
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-6 border-t border-zinc-800 pt-8 sm:gap-10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-mono text-2xl font-extrabold text-white sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-xs text-zinc-400 sm:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <footer className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-zinc-800/80 py-10 sm:flex-row sm:items-center">
          <div>
            <p className="text-base font-semibold text-white">Keep learning.</p>
            <p className="mt-1 text-sm text-zinc-400">
              Choose a resource and take the next useful step.
            </p>
          </div>
          <Link
            to="/mcq"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-indigo-500/60 hover:bg-zinc-800"
          >
            Start practicing <span aria-hidden="true">→</span>
          </Link>
        </footer>
      </main>
    </div>
  )
}