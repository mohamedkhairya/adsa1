import React from 'react'
import { Link } from "react-router-dom";
import postsData from "./../../posts.json"
import "./SuggestedPosts.css";
const SuggestedPosts = ({ category, currentSlug }) => {
    const { posts } = postsData
    const relatedPosts = posts.filter((post) => post.category === category && post.slug !== currentSlug).slice(0, 3);
    return (
        <div className=" py-5 section-bg border-top border-secondary">
            <div className="container">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="d-flex align-items-center gap-3">
                        <span className="icon-suggest">
                            <i className="fa-solid fa-images text-orange fs-4"></i>
                        </span>
                        <div>
                            <h2 className="h4 fw-bold text-white mb-1">مقالات قد تعجبك</h2>
                            <p className="text-secondary small mb-0">
                                استكشف المزيد من المحتوى المميز
                            </p>
                        </div>
                    </div>
                    <Link
                        to="/blog"
                        className="d-none d-sm-flex align-items-center gap-2 text-orange fw-semibold text-decoration-none hover-orange group"
                    >
                        عرض الكل <i className="fa-solid fa-arrow-left group-hover-arrow"></i>
                    </Link>
                </div>

                {/* Posts Grid */}
                <div className="row g-4">
                    {relatedPosts.map((post) => (
                        <div key={post.id} className="col-sm-6 col-lg-4">
                            <Link
                                to={`/blog/${post.slug}`}
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                                className="suggest-card  d-block text-decoration-none"
                            >
                                <div className="position-relative overflow-hidden suggest-img">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-100 h-100 object-fit-cover img-hover"
                                    />
                                    <div className="overlay-gradient"></div>
                                    <span className="badge bg-orange text-white position-absolute top-0 end-0 m-2">
                                        {post.category}
                                    </span>
                                </div>
                                <div className="p-3">
                                    <h3 className="fw-bold  mb-2 suggest-title">
                                        {post.title}
                                    </h3>
                                    <div className="d-flex justify-content-between align-items-center text-secondary small">
                                        <span className="d-flex align-items-center gap-2">
                                            <img
                                                src={post.author.avatar}
                                                alt={post.author.name}
                                                className="rounded-circle"
                                                width="24"
                                                height="24"
                                            />
                                            {post.author.name}
                                        </span>
                                        <span>{post.readTime}</span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>

            </div>

        </div>

    )
}

export default SuggestedPosts



