import React from 'react'
import "./BlogList.css"
import { Link } from 'react-router-dom';
const BlogsList = ({ posts }) => {
    return (
        <div>
            {posts.map((post) => (
                <article key={post.id} className="list-card  rounded border border-dark overflow-hidden mb-3" >
                    <Link className='d-flex flex-column flex-md-row text-decoration-none' to={`/blog/${post.slug}`}>
                        <div className=" position-relative col-md-3 col-12">
                            <img src={post.image} alt={post.title} className="w-100 h-100 object-fit-cover list-img" />
                            <div className="overlay"></div>
                        </div>
                        <div className=" p-4 d-flex flex-column justify-content-center">
                            <div className="d-flex flex-wrap align-items-center gap-3 mb-2">
                                <span className="fw-bold category-badge">{post.category}</span>
                                <span className="text-secondary small d-flex align-items-center gap-1">
                                    <i className="fa-regular fa-clock"></i> {post.readTime}
                                </span>
                                <span className="text-secondary small d-flex align-items-center gap-1">
                                    <i className="fa-regular fa-calendar"></i> {post.date}
                                </span>
                            </div>
                            <h2 className=" fs-3 fw-bold article-title   mb-2 hover-orange">
                                {post.title}
                            </h2>
                            <p className="text-secondary small mb-3">{post.excerpt}</p>
                            <div className="d-flex justify-content-between align-items-center mt-auto">
                                <div className="d-flex align-items-center gap-2">
                                    <img src={post.author.avatar} alt={post.author.name} className="rounded-circle border border-dark" width="40" height="40" />
                                    <div>
                                        <p className="mb-0 text-white small fw-medium">
                                            {post.author.name}
                                        </p>
                                        <p className="mb-0 text-secondary small">{post.author.role}</p>
                                    </div>
                                </div>
                                <span className="text-orange fw-semibold small d-none d-sm-inline-flex align-items-center gap-2">
                                    اقرأ المقال <i className="fa-solid fa-arrow-left"></i>
                                </span>
                            </div>
                        </div>
                    </Link>
                </article>
            ))}

        </div>
    )
}

export default BlogsList
