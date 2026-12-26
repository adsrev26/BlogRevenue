import React from 'react'
import { Link } from 'react-router-dom'

export default function McqSubjectPage({ subject, description, datasets }) {
  const questions = datasets.flatMap((dataset) =>
    (dataset.questions || []).map((question) => ({ ...question })),
  )
  const [answers, setAnswers] = React.useState({})
  const [submitted, setSubmitted] = React.useState(false)
  const [sectionIndex, setSectionIndex] = React.useState(0)
  const sectionSize = 20
  const sectionCount = Math.ceil(questions.length / sectionSize)
  const sectionStart = sectionIndex * sectionSize
  const sectionQuestions = questions.slice(sectionStart, sectionStart + sectionSize)

  React.useEffect(() => {
    document.title = `${subject} MCQ Practice & Answers | MCQ Library`

    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', description)

    const subjectPath = subject === 'Data Warehousing and Mining'
      ? 'warehousing'
      : subject === 'C++'
        ? 'c++'
        : subject.toLowerCase().replaceAll(' ', '-')
    const canonical = `${window.location.origin}/mcq/${subjectPath}`
    let link = document.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.setAttribute('rel', 'canonical')
      document.head.appendChild(link)
    }
    link.setAttribute('href', canonical)

    const existingScript = document.querySelector('script[data-mcq-jsonld]')
    if (existingScript) existingScript.remove()
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.setAttribute('data-mcq-jsonld', 'true')
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Quiz',
      name: `${subject} MCQ Practice`,
      description,
      educationalLevel: 'Beginner to advanced',
      about: subject,
    })
    document.head.appendChild(script)

    return () => script.remove()
  }, [subject, description])

  const score = questions.reduce(
    (total, question, index) => total + (answers[index] === question.answer ? 1 : 0),
    0,
  )
  const answeredCount = Object.keys(answers).length

  function chooseAnswer(questionIndex, option) {
    if (submitted) return
    setAnswers((current) => ({ ...current, [questionIndex]: option }))
  }

  function submitQuiz() {
    setSubmitted(true)
    window.requestAnimationFrame(() =>
      document.querySelector('.quiz-result')?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
    )
  }

  function resetQuiz() {
    setAnswers({})
    setSubmitted(false)
    setSectionIndex(0)
  }

  function goToSection(index) {
    setSectionIndex(index)
    window.requestAnimationFrame(() =>
      document.querySelector('.quiz-header')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    )
  }

  const sectionAnsweredCount = sectionQuestions.filter(
    (_, offset) => answers[sectionStart + offset] !== undefined,
  ).length
  const sectionComplete = sectionAnsweredCount === sectionQuestions.length

  return (
    <main className="quiz-page">
      <div className="quiz-shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/mcq">MCQ Library</Link>
          <span aria-hidden="true">/</span>
          <span>{subject}</span>
        </nav>

        <header className="quiz-header">
          <div>
            <p className="eyebrow">Subject practice</p>
            <h1>{subject} MCQs</h1>
            <p>{description}</p>
          </div>
          <div className="question-count">{questions.length}<span>Questions</span></div>
        </header>

        {submitted && (
          <section className="quiz-result" aria-live="polite">
            <p>Quiz completed</p>
            <strong>{score} / {questions.length}</strong>
            <span>{Math.round((score / questions.length) * 100)}% score</span>
            <button type="button" onClick={resetQuiz}>Try again</button>
          </section>
        )}

        {!submitted && (
          <nav className="section-tabs" aria-label="Quiz sections">
            {Array.from({ length: sectionCount }, (_, index) => (
              <button
                type="button"
                className={index === sectionIndex ? 'active' : ''}
                onClick={() => goToSection(index)}
                key={index}
              >
                Section {index + 1}
                <span>{index * sectionSize + 1}-{Math.min((index + 1) * sectionSize, questions.length)}</span>
              </button>
            ))}
          </nav>
        )}

        <form onSubmit={(event) => { event.preventDefault(); submitQuiz() }}>
          <div className="question-list">
            {sectionQuestions.map((question, sectionOffset) => {
              const questionIndex = sectionStart + sectionOffset
              const isCorrect = answers[questionIndex] === question.answer
              return (
                <fieldset
                  className={`question-card ${submitted ? (isCorrect ? 'correct' : 'incorrect') : ''}`}
                  key={`${question.number}-${questionIndex}`}
                >
                  <legend>
                    <span className="question-number">Question {questionIndex + 1}</span>
                    {question.difficulty && <span className="difficulty">{question.difficulty}</span>}
                  </legend>
                  <h2>{question.question}</h2>
                  <div className="options">
                    {question.options.map((option) => (
                      <label className={`option ${answers[questionIndex] === option ? 'selected' : ''}`} key={option}>
                        <input
                          type="radio"
                          name={`question-${questionIndex}`}
                          value={option}
                          checked={answers[questionIndex] === option}
                          onChange={() => chooseAnswer(questionIndex, option)}
                          disabled={submitted}
                        />
                        <span className="radio-mark" aria-hidden="true" />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                  {submitted && (
                    <p className="answer-feedback">
                      {isCorrect ? 'Correct.' : `Incorrect. Correct answer: ${question.answer}`}
                    </p>
                  )}
                </fieldset>
              )
            })}
          </div>

          {!submitted && (
            <div className="submit-bar">
              <p>
                Section {sectionIndex + 1}: {sectionAnsweredCount} of {sectionQuestions.length} answered
                <span className="total-progress"> · {answeredCount} of {questions.length} total</span>
              </p>
              {sectionIndex < sectionCount - 1 ? (
                <button
                  type="button"
                  className="next-section"
                  disabled={!sectionComplete}
                  onClick={() => goToSection(sectionIndex + 1)}
                >
                  Next section →
                </button>
              ) : (
                <button type="submit" disabled={answeredCount !== questions.length}>
                  Submit answers
                </button>
              )}
            </div>
          )}
        </form>
      </div>
    </main>
  )
}
