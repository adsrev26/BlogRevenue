import React, { useEffect, useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { SiteHeader } from '../App'
import posts from '../data/blogs.json'
import './BlogPage.css'

export default function BlogPage() {
  const [activeFilter, setActiveFilter] = useState('All')

  useEffect(() => {
    document.title = 'Stories & Cybersecurity | ADS REVENUE'
  }, [])

  // Extract unique categories from post.type
  const categories = useMemo(() => {
    const types = Array.from(new Set(posts.map((post) => post.type).filter(Boolean)))
    return ['All', ...types]
  }, [])

  const filteredPosts = useMemo(() => {
    if (activeFilter === 'All') return posts
    return posts.filter((post) => post.type === activeFilter)
  }, [activeFilter])

  // Spotlight the first post when viewing "All"
  const featuredPost = activeFilter === 'All' && filteredPosts.length > 0 ? filteredPosts[0] : null
  const gridPosts = featuredPost ? filteredPosts.slice(1) : filteredPosts

  return (
    <div className="inner-page blog-page">
      <SiteHeader dark />

      <main className="blog-container">
        {/* Hero Header */}
        <section className="blog-hero">
          <div className="blog-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Journal
          </div>
          <h1 className="blog-title">Notes on software, security, and technical work.</h1>
          <p className="blog-subtitle">
            Practical explanations and field observations drawn from software projects and security practices.
          </p>

          {/* Category Filter Pills */}
          {categories.length > 2 && (
            <nav className="filter-bar" aria-label="Filter stories by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${activeFilter === cat ? 'active' : ''}`}
                  onClick={() => setActiveFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </nav>
          )}
        </section>

        {/* Featured Story */}
        {featuredPost && (
          <section className="featured-section" aria-label="Featured story">
            <Link to={featuredPost.path} className={`featured-card ${featuredPost.accent || ''}`}>
              <div className="featured-art">
                {featuredPost.image && (
                  <img
                    className="post-art-image"
                    src={featuredPost.image}
                    alt={featuredPost.imageAlt || ''}
                  />
                )}
                <span className="post-art-overlay" aria-hidden="true" />
                <span className="post-badge">{featuredPost.type}</span>
                <span className="featured-label">Latest Dispatch</span>
              </div>
              <div className="featured-content">
                <time className="post-date">{featuredPost.date}</time>
                <h2>{featuredPost.title}</h2>
                <p>{featuredPost.text}</p>
                <span className="post-link">
                  Read story <span className="arrow" aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </section>
        )}

        {/* Post Grid */}
        <section className="post-grid" aria-label="Blog posts">
          {gridPosts.map((post) => (
            <article className={`post-card ${post.accent || ''}`} key={post.slug}>
              <Link to={post.path} className="post-card-link">
                <div className="post-art">
                  {post.image && (
                    <img
                      className="post-art-image"
                      src={post.image}
                      alt={post.imageAlt || ''}
                      loading="lazy"
                    />
                  )}
                  <span className="post-art-overlay" aria-hidden="true" />
                  <span className="post-badge">{post.type}</span>
                </div>
                <div className="post-content">
                  <time className="post-date">{post.date}</time>
                  <h2>{post.title}</h2>
                  <p className="post-excerpt">{post.text}</p>
                  <span className="post-link">
                    Read story <span className="arrow" aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </section>

        {filteredPosts.length === 0 && (
          <div className="empty-state">
            <p>No stories found in this category yet.</p>
          </div>
        )}
      </main>
    </div>
  )
}