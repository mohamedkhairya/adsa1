import React from "react";
import "./BlogsCards.css";
import BlogsList from './../BlogsList/BlogsList';
import { Link } from 'react-router-dom';

const BlogsCards = ({ posts, viewMode, setViewMode }) => {
    return (
        <section className="bg-black   py-5">
            <div className="container">
                <div className="row g-4">
                    <div className="mb-4 d-flex justify-content-between align-items-center">
                        <p className="text-secondary">عرض <span className="text-white fw-bold">{posts.length}</span> مقالات</p>
                        <div className="d-flex align-items-center gap-2">
                            <div className="d-flex align-items-center rounded p-1 view-style">
                                <button className={`p-2 rounded-2 border-0 ${viewMode === "grid" ? "bg-orange text-white" : "text-secondary bg-transparent hover-white"}`} title="عرض شبكي" onClick={() => setViewMode("grid")}
                                >
                                    <i className="fa-solid fa-border-all"></i>
                                </button>

                                <button className={`p-2 rounded-2 border-0 ${viewMode === "list" ? "bg-orange text-white" : "text-secondary bg-transparent hover-white"}`} title="عرض قائمة" onClick={() => setViewMode("list")}
                                >
                                    <i className="fa-solid fa-list"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    {viewMode === "grid" ? (
                        posts.map((post) => (
                            <article key={post.id} className="col-md-6 col-lg-4">
                                <Link className="text-decoration-none" to={`/blog/${post.slug}`}>
                                    <div className="blog-card overflow-hidden">
                                        <div className="position-relative overflow-hidden card-img-top">
                                            <img src={post.image} alt={post.title} className="w-100 h-100 object-fit-cover blog-img" />
                                            <div className="overlay"></div>
                                            <span className="badge category-badge position-absolute top-0 end-0 m-3">
                                                {post.category}
                                            </span>
                                        </div>

                                        <div className="card-body p-3">
                                            <div className="d-flex text-secondary align-items-center gap-2 mb-3">
                                                <span className="d-flex align-items-center gap-1">
                                                    <i className="fa-solid fa-clock"></i> {post.readTime}
                                                </span>
                                                <span className="dot"></span>
                                                <span>{post.date}</span>
                                            </div>

                                            <h5 className=" fw-bold mb-3 article-title hover-orange">
                                                {post.title}
                                            </h5>
                                            <p className="text-secondary small mb-4">
                                                {post.excerpt}
                                            </p>

                                            <div className="d-flex justify-content-between align-items-center pt-3 border-top border-dark">
                                                <div className="d-flex align-items-center gap-2">
                                                    <img src={post.author.avatar} alt={post.author.name} className="rounded-circle avatar-img border border-dark" />
                                                    <div>
                                                        <p className="mb-0 text-white small fw-medium">
                                                            {post.author.name}
                                                        </p>
                                                        <p className="mb-0 text-secondary small">
                                                            {post.author.role}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="arrow-btn d-flex align-items-center justify-content-center">
                                                    <i className="fa-solid fa-chevron-left"></i>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>

                            </article>
                        ))
                    ) : <BlogsList posts={posts} />}
                </div>
            </div>
        </section>

    );
};

export default BlogsCards;
