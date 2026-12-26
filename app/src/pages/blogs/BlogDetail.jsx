import React from 'react'
import { Link } from 'react-router-dom'
import { SiteHeader } from '../../App'

const seo = {
  'weak-password-habits': {
    title: 'Understanding Weak Password Habits and Safer Fixes',
    description: 'Learn practical ways to stop password reuse, use a password manager, add stronger account protection, and respond when account credentials are exposed.',
  },
  'one-bug-one-log': {
    title: 'Debugging Intermittent Production Software Bugs',
    description: 'A practical debugging approach for intermittent production failures, including timelines, correlation data, focused hypotheses, and controlled reproduction.',
  },
  'zero-trust-policy': {
    title: 'Zero Trust Policy: Principles, Controls and Pitfalls',
    description: 'Understand zero-trust policy basics, least privilege, context checks, rollout priorities, and the misconceptions that make adoption harder.',
  },
  'good-documentation': {
    title: 'Writing Technical Documentation Teams Can Use',
    description: 'Learn how to write useful system decisions and procedures, place documentation near the work, and keep critical team knowledge current.',
  },
  'ai-coding-assistants': {
    title: 'Using AI Coding Assistants Responsibly in Engineering',
    description: 'See when AI coding tools help, how to review their code, which risks to check, and how to keep human ownership in the development workflow.',
  },
  'platform-engineering': {
    title: 'Platform Engineering Without the Hype: A Practical View',
    description: 'Understand what internal platform teams provide, why paved paths need exits, how ownership remains distributed, and how usefulness is measured.',
  },
  'passkeys-after-password': {
    title: 'Passkeys After Passwords: Benefits and Account Risks',
    description: 'Learn how passkeys work, why they reduce password reuse and phishing risk, and why recovery, sessions, and support controls remain important.',
  },
  'api-outage': {
    title: 'Investigating an API Outage Across System Boundaries',
    description: 'Use timelines, correlation identifiers, capacity checks, and controlled reproduction to investigate intermittent API failures across system boundaries.',
  },
}

export default function BlogDetail({ post, eyebrow = 'Journal', children }) {
  React.useEffect(() => {
    const routeSeo = seo[post.slug] || { title: post.title, description: post.text }
    document.title = routeSeo.title

    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', routeSeo.description)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `${window.location.origin}${post.path}`)
  }, [post])

  return (
    <div className={`inner-page blog-detail-page ${post.accent}`}>
      <SiteHeader dark />
      <main>
        <Link className="back-link" to="/blog">← All stories</Link>
        <article className="blog-detail">
          <header>
            <p>{eyebrow} · {post.type}</p>
            <h1>{post.title}</h1>
            <span>{post.date}</span>
          </header>
          <div className="blog-detail-summary">{post.text}</div>
          {post.image && (
            <figure className="blog-detail-media">
              <img src={post.image} alt={post.imageAlt || ''} loading="lazy" />
            </figure>
          )}
          <div className="blog-detail-body">{children}</div>
          {post.videoId && (
            <section className="blog-video" aria-label="Related YouTube video">
              <p>Continue learning</p>
              <h2>{post.videoTitle || 'Related video'}</h2>
              <div className="blog-video-frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${post.videoId}`}
                  title={post.videoTitle || 'Related YouTube video'}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </section>
          )}
        </article>
      </main>
    </div>
  )
}
