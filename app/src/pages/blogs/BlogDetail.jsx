import React from 'react'
import { Link } from 'react-router-dom'
import { SiteHeader } from '../../App'

export default function BlogDetail({ post, eyebrow = 'Journal', children }) {
  React.useEffect(() => {
    document.title = `${post.title} | ADS REVENUE`
  }, [post.title])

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
