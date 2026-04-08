import React from 'react'
import { Link } from 'react-router-dom'
import "./LatestBlogsPosts.css"
const LatestBlogsPosts = ({ post }) => {
  return (
    <>
      <div className="col-md-6 col-lg-4">
        <article className="blog-card h-100">
          <Link to={`/blog/${post.slug}`} className="text-decoration-none h-100 d-block">

            {/* Image */}
            <div className="blog-img-wrapper position-relative">
              <img
                src={post.image}
                alt={post.title}
                className="img-fluid w-100 h-100 blog-img"
              />

              <div className="blog-img-overlay"></div>

              <span className="blog-category badge">
                {post.category}
              </span>
            </div>

            <div className="blog-content p-4">
              <div className="blog-meta d-flex align-items-center gap-2 mb-3">
                <span>
                  <i className="fa-regular fa-clock me-1"></i>
                  {post.readTime}
                </span>
                <span className="dot"></span>
                <span>{post.date}</span>
              </div>

              <h5 className="blog-title mb-3">
                {post.title}
              </h5>

              <p className="blog-desc mb-4">
                {post.excerpt}
              </p>

              
              <div className="blog-footer d-flex justify-content-between align-items-center pt-3">
                <div className="d-flex align-items-center gap-2">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="author-img"
                  />
                  <div>
                    <div className="author-name">{post.author.name}</div>
                    <div className="author-role">{post.author.role}</div>
                  </div>
                </div>

                <div className="arrow-circle">
                  <i className="fa-solid fa-chevron-left"></i>
                </div>
              </div>
            </div>

          </Link>
        </article>
      </div>


    </>
  )
}

export default LatestBlogsPosts
