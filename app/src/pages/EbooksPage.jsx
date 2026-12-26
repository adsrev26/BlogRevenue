import React from 'react'
import { useNavigate } from 'react-router-dom'
import { SiteHeader } from '../App'

export const books = [
  { title: 'Modern C++ Field Guide', category: 'Programming', subtitle: 'Notes and examples for revisiting C++ language concepts and common patterns.', file: 'https://cdn.jsdelivr.net/gh/adsrev26/warehouse@main/ebooks/C%2B%2B.pdf', accent: '#ef7d55' },
  { title: 'Learn Python for Machine learning', category: 'Artificial Intelligence', subtitle: 'An introductory text for Python, data work, algorithms, and machine learning.', file: 'https://www.nrigroupindia.com/e-book/Introduction%20to%20Machine%20Learning%20with%20Python%20(%20PDFDrive.com%20)-min.pdf', accent: '#6d79dc' },
  { title: 'Data Warehousing & Mining', category: 'Data', subtitle: 'A reference on warehouse design, analytical data models, and mining methods.', file: 'https://dl.ebooksworld.ir/motoman/Cambridge.University.Press.Data.Mining.and.Data.Warehousing.www.EBooksWorld.ir.pdf', accent: '#26a477' },
  { title: 'Eloquent JavaScript', category: 'JavaScript', subtitle: 'A programming book covering JavaScript, algorithms, and browser development.', file: 'https://eloquentjavascript.net/Eloquent_JavaScript.pdf', accent: '#f2b544' },
  { title: 'Dive into Deep Learning', category: 'Artificial Intelligence', subtitle: 'Interactive lessons on neural networks and practical deep-learning code.', file: 'https://d2l.ai/d2l-en.pdf', accent: '#7c5cff' },
  { title: 'Structure and Interpretation of Computer Programs', category: 'Computer Science', subtitle: 'A foundational computer science text built around abstraction and computation.', file: 'https://web.mit.edu/alexmv/6.037/sicp.pdf', accent: '#d45d79' },
  { title: 'Operating Systems: Three Easy Pieces', category: 'Operating Systems', subtitle: 'A readable introduction to virtualization, concurrency, and persistent storage.', file: 'https://pages.cs.wisc.edu/~remzi/OSTEP/', accent: '#2f80ed' },
  { title: 'Open Data Structures', category: 'Data Structures', subtitle: 'An open text covering common structures, algorithms, and implementation choices.', file: 'https://opendatastructures.org/ods-python.pdf', accent: '#16a085' },
  { title: 'Crypto 101', category: 'Cybersecurity', subtitle: 'An introduction to cryptographic building blocks and practical security concepts.', file: 'https://www.crypto101.io/crypto101.pdf', accent: '#3f51b5' },
]

export default function EbooksPage() {
  const navigate = useNavigate()

  React.useEffect(() => {
    document.title = 'Programming & Tech E-books Library'
    const meta = document.querySelector('meta[name="description"]') || document.head.appendChild(document.createElement('meta'))
    meta.setAttribute('name', 'description')
    meta.setAttribute('content', 'Browse programming, data, AI, operating systems, and cybersecurity e-books, then open the download page for each resource.')
  }, [])
  return (
    <div className="inner-page ebooks-page">
      <SiteHeader dark />
      <main>
        <section className="inner-hero">
          <p>Digital library</p>
          <h1>Books for subjects you are studying</h1>
          <span>Browse longer references, open textbooks, and choose material that matches your current topic.</span>
        </section>
        <section className="book-grid" aria-label="E-books">
          {books.map((book) => (
            <button
              type="button"
              className="book-card-trigger"
              onClick={() => navigate(`/downloading?book=${encodeURIComponent(book.title)}`, { state: { book } })}
              key={book.title}
            >
            <article className="book-card">
              <div className="book-cover" style={{ '--book-accent': book.accent }}>
                <div className="book-placeholder">BOOK IMAGE</div>
                <span>{book.category}</span>
                <h2>{book.title}</h2>
              </div>
              <div className="book-info">
                <p>{book.subtitle}</p>
                  <span style={{color:'white',padding:'10px',background:'#0270ff',borderRadius:'5px'}}>
                    Download Pdf
                  </span>   
              </div>
            </article>
            </button>
          ))}
        </section>
      </main>
    </div>
  )
}
