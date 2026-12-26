import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const appDir = join(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(appDir, 'dist')
const template = await readFile(join(distDir, 'index.html'), 'utf8')
const baseUrl = 'https://blogrevenue-1.onrender.com'

const routes = [
  ['/', 'Learning Hub | MCQ Practice, E-books, Attendance & Stories', 'Practice MCQs, download e-books, use attendance tools, and read technology stories.'],
  ['/mcq', 'MCQ Practice | ADS REVENUE', 'Practice subject MCQs and test your knowledge.'],
  ['/mcq/c++', 'C++ MCQ Practice | ADS REVENUE', 'Practice C++ MCQs covering language and programming concepts.'],
  ['/mcq/warehousing', 'Warehousing MCQs | ADS REVENUE', 'Practice warehousing and supply-chain MCQs.'],
  ['/mcq/networking', 'Networking MCQs | ADS REVENUE', 'Practice networking MCQs and concepts.'],
  ['/ebooks', 'E-books | ADS REVENUE', 'Browse practical e-books for programming, data, and cybersecurity.'],
  ['/downloading', 'Download E-books | ADS REVENUE', 'Download learning resources from the ADS REVENUE library.'],
  ['/attendence', 'Attendance LMS Helper | ADS REVENUE', 'Use the attendance LMS helper.'],
  ['/blog', 'Technology and Cybersecurity Stories | ADS REVENUE', 'Read practical technology, AI, cloud, and cybersecurity stories.'],
  ['/blog/weak-password-habits', 'Weak Password Habits | ADS REVENUE', 'Why credential reuse remains a high-impact risk.'],
  ['/blog/one-bug-one-log', 'One Bug, One Log | ADS REVENUE', 'A practical story about tracing an intermittent production issue.'],
  ['/blog/zero-trust-policy', 'Zero Trust Policy | ADS REVENUE', 'Core mindset, controls, and misconceptions behind zero trust.'],
  ['/blog/good-documentation', 'Good Documentation as a Team Feature | ADS REVENUE', 'How clear technical writing improves teams and support.'],
  ['/blog/ai-coding-assistants', 'AI Coding Assistants | ADS REVENUE', 'The benefits and risks of AI-assisted code generation.'],
  ['/blog/platform-engineering', 'Platform Engineering | ADS REVENUE', 'How internal developer platforms reduce team friction.'],
  ['/blog/passkeys-after-password', 'Passkeys After Password | ADS REVENUE', 'What passkeys change for phishing resistance and account security.'],
  ['/blog/api-outage', 'The API Outage Nobody Could Reproduce | ADS REVENUE', 'A field guide to investigating disappearing production timeouts.'],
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

  const canonicalTag = `<link rel="canonical" href="${canonical}" />`
  shell = shell.includes('rel="canonical"')
    ? shell.replace(/<link rel="canonical" href="[^"]*" \/>/, canonicalTag)
    : shell.replace('</head>', `    ${canonicalTag}\n  </head>`)

  const relativeDir = route === '/' ? '' : route.replace(/^\/+/, '')
  const outputDir = join(distDir, relativeDir)
  await mkdir(outputDir, { recursive: true })
  await writeFile(join(outputDir, 'index.html'), shell)
}
