import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const appDir = join(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(appDir, 'dist')
const template = await readFile(join(distDir, 'index.html'), 'utf8')
const baseUrl = 'https://blogrevenue-1.onrender.com'

const routes = [
  ['/', 'Learning Resources: MCQs, E-books & Tech Notes', 'Use subject MCQs, browse e-books, open the LMS attendance dashboard, and read practical technology and security articles for focused study and work.'],
  ['/mcq', 'C++, Networking & Warehousing MCQs', 'Practise C++, networking, and warehousing MCQs, submit answers, and review your score with question-by-question results to guide revision.'],
  ['/mcq/c++', 'C++ MCQs: Practice Concepts and Answers', 'Practise C++ fundamentals, object-oriented programming, inheritance, and core language behavior with scored multiple-choice questions and answer review.'],
  ['/mcq/warehousing', 'Warehousing and Data Mining MCQs', 'Practise warehousing architecture, dimensional modeling, ETL, OLAP, data mining, and evaluation concepts with focused scored quizzes and answer review.'],
  ['/mcq/networking', 'Networking MCQs: Protocols and Layers', 'Practise networking MCQs covering the OSI model, protocols, addressing, routing, devices, and common security concepts in structured quiz sections.'],
  ['/ebooks', 'Programming and Technology E-books', 'Browse programming, data, AI, operating systems, and cybersecurity e-books, then open the download page for details and the available resource.'],
  ['/downloading', 'E-book Download Resources', 'Open a selected e-book, review its subject and description, and use the download control after the waiting period for the available resource.'],
  ['/attendence', 'LMS Attendance Dashboard', 'Sign in to an available LMS account, review course progress and units, and use the attendance dashboard without unrelated resources or extra setup.'],
  ['/blog', 'Software, Security and Technical Notes', 'Read practical explanations and field observations about software projects, security practices, documentation, and team work without unrelated coverage.'],
  ['/blog/weak-password-habits', 'Understanding Weak Password Habits and Safer Fixes', 'Learn practical ways to stop password reuse, use a password manager, add stronger account protection, and respond when account credentials are exposed.'],
  ['/blog/one-bug-one-log', 'Debugging Intermittent Production Software Bugs', 'A practical debugging approach for intermittent production failures, including timelines, correlation data, focused hypotheses, and controlled reproduction.'],
  ['/blog/zero-trust-policy', 'Zero Trust Policy: Principles, Controls and Pitfalls', 'Understand zero-trust policy basics, least privilege, context checks, rollout priorities, and misconceptions that make adoption harder for teams.'],
  ['/blog/good-documentation', 'Writing Technical Documentation Teams Can Use', 'Learn how to write useful system decisions and procedures, place documentation near the work, and keep critical team knowledge accurate and current.'],
  ['/blog/ai-coding-assistants', 'Using AI Coding Assistants Responsibly in Engineering', 'See when AI coding tools help, how to review generated code, which risks to check, and how to keep human ownership in the development workflow.'],
  ['/blog/platform-engineering', 'Platform Engineering Without the Hype: A Practical View', 'Understand what internal platform teams provide, why paved paths need exits, how ownership remains distributed, and how usefulness is measured.'],
  ['/blog/passkeys-after-password', 'Passkeys After Passwords: Benefits and Account Risks', 'Learn how passkeys work, why they reduce password reuse and phishing risk, and why recovery, sessions, and support controls still matter.'],
  ['/blog/api-outage', 'Investigating an API Outage Across System Boundaries', 'Use timelines, correlation identifiers, capacity checks, and controlled reproduction to investigate intermittent API failures across system boundaries.'],
]

const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

for (const [route, title, description] of routes) {
  const canonical = route === '/' ? `${baseUrl}/` : `${baseUrl}${route}`
  let shell = template
  shell = shell.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
  shell = shell.replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escapeHtml(description)}" />`)
  shell = shell.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeHtml(title)}" />`)
  shell = shell.replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escapeHtml(description)}" />`)
  shell = shell.replace(/<meta property="og:url"[^>]*>/, '')
  shell = shell.replace('</head>', `    <meta property="og:url" content="${canonical}" />\n  </head>`)

  if (route === '/downloading') {
    shell = shell.replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, nofollow" />')
    shell = shell.replace(/<link rel="canonical"[^>]*>/, '')
  }

  if (route !== '/downloading') {
    const canonicalTag = `<link rel="canonical" href="${canonical}" />`
    shell = shell.includes('rel="canonical"')
      ? shell.replace(/<link rel="canonical" href="[^"]*" \/>/, canonicalTag)
      : shell.replace('</head>', `    ${canonicalTag}\n  </head>`)
  }

  const relativeDir = route === '/' ? '' : route.replace(/^\/+/, '')
  const outputDir = join(distDir, relativeDir)
  await mkdir(outputDir, { recursive: true })
  await writeFile(join(outputDir, 'index.html'), shell)
}
