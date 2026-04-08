import { Link } from "react-router-dom";
import "./FeaturedPosts.css";

function FeaturedPosts({ posts }) {
    return (
        <div className="d-flex flex-column gap-4">
            {posts.map(post => (
                <Link
                    key={post.id}
                    to={`/blog/${post.slug}`}
                    className="text-decoration-none"
                >
                    <article className="bg-dark rounded-4 overflow-hidden featured-article">
                        <div className="row g-0">

                            <div className="col-md-6 overflow-hidden article-image position-relative">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="h-100 w-100 object-fit-cover"
                                />

                                <span className="badge bg-warning position-absolute top-0 end-0 m-3">
                                    <i className="fa-solid fa-star me-1"></i>
                                    مميز
                                </span>
                            </div>

                            <div className="col-md-6 p-4 d-flex flex-column">

                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <span className="badge bg-warning bg-opacity-10 text-warning border border-warning">
                                        {post.category}
                                    </span>

                                    <span className="text-secondary small">
                                        <i className="fa-regular fa-clock me-1"></i>
                                        {post.readTime}
                                    </span>
                                </div>

                                <h3 className="article-title fw-bold mb-3">
                                    {post.title}
                                </h3>

                                <p className="text-secondary mb-4">
                                    {post.excerpt}
                                </p>

                                <div className="d-flex justify-content-between align-items-center mt-auto">

                                    {/* Author */}
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="position-relative ">
                                            <img
                                                src={post.author.avatar}
                                                alt={post.author.name}
                                                className="rounded-circle author-img"
                                               
                                            />
                                            <span className="author-dot"></span>
                                        </div>

                                        <div>
                                            <p className="mb-0 text-white fw-semibold small">
                                                {post.author.name}
                                            </p>
                                            <p className="mb-0 text-secondary small">
                                                {post.date}
                                            </p>
                                        </div>
                                    </div>

                                    <span className=" fw-semibold read-more d-flex align-items-center gap-2">
                                        <span>اقرأ المقال</span>
                                        <i className="fa-solid fa-arrow-left"></i>
                                    </span>

                                </div>
                            </div>
                        </div>
                    </article>
                </Link>
            ))}
        </div>
    );
}

export default FeaturedPosts;
