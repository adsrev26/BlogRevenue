import React from 'react'
import { NavLink } from 'react-router-dom'

const subjects = [
  { name: 'C++', path: '/mcq/c++', description: 'Practice C++ fundamentals, OOP concepts, inheritance, and core language behavior.', accent: 'cpp' },
  { name: 'Warehousing', path: '/mcq/warehousing', description: 'Test your knowledge of data warehousing, dimensional modeling, and data mining.', accent: 'warehousing' },
  { name: 'Networking', path: '/mcq/networking', description: 'Explore MCQs covering network layers, protocols, devices, addressing, and security.', accent: 'networking' },
]

export default function McqHome() {
  React.useEffect(() => {
    document.title = 'C++, Networking & Warehousing MCQs'

    let description = document.querySelector('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.setAttribute('name', 'description')
      document.head.appendChild(description)
    }
    description.setAttribute(
      'content',
      'Practise C++, networking, and warehousing MCQs, submit answers, and review your score with question-by-question results.',
    )

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `${window.location.origin}/mcq`)

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.setAttribute('data-mcq-library-jsonld', 'true')
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'MCQ Practice Library',
      description: 'C++, Warehousing and Networking multiple-choice practice quizzes.',
      url: `${window.location.origin}/mcq`,
    })
    document.head.appendChild(script)

    return () => script.remove()
  }, [])

  return (
    <main className="mcq-page">
      <div className="mcq-shell">
        <header className="hero-panel">
          <p className="eyebrow">Subject practice</p>
          <h1>MCQ Practice Library</h1>
          <p>Choose a subject, answer the questions in manageable sections, and submit to see which topics need another look.</p>
        </header>
        <section className="subject-grid" aria-label="MCQ subjects">
          {subjects.map((subject) => (
            <NavLink className={`subject-card ${subject.accent}`} key={subject.path} to={subject.path}>
              <div className="subject-icon" aria-hidden="true">{subject.name === 'C++' ? 'C++' : subject.name.slice(0, 1)}</div>
              <div>
                <p className="subject-kicker">Subject</p>
                <h2>{subject.name}</h2>
                <p>{subject.description}</p>
              </div>
              <span className="card-link">Start quiz <span aria-hidden="true">→</span></span>
            </NavLink>
          ))}
        </section>
      </div>
    </main>
  )
}
