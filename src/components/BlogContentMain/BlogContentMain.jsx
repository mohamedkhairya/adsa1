import React from "react";
import "./BlogContentMain.css";
import { Link } from "react-router-dom";

const BlogContentMain = ({ post }) => {
    const parseContent = (content) => {
        const parts = content.split("\n\n");
        const result = [];

        let sectionIndex = 0;

        for (let i = 0; i < parts.length; i++) {
            if (parts[i].startsWith("##")) {
                result.push({
                    type: "section",
                    id: `section-${sectionIndex}`,
                    title: parts[i].replace("##", "").trim(),
                    body: parts[i + 1],
                });
                sectionIndex++;
                i++;
            } else {
                result.push({
                    type: "intro",
                    text: parts[i],
                });
            }
        }

        return result;
    };

    const contentData = parseContent(post.content);

    return (
        <div className="section-bg" >
            <section className="container py-5">
                <div className="row g-5">
                    <div className="col-lg-8 order-2 order-lg-1">
                        <div className="p-4 bg-gradient-orange rounded-3 border border-orange mb-4">
                            <p className="fs-5 text-light fst-italic">"{post.excerpt}"</p>
                        </div>

                        {/* ال content */}
                        <div className="prose-custom">
                            {contentData.map((block, index) =>
                                block.type === "intro" ? (
                                    <p key={index} className="text-secondary fs-6 mb-4">
                                        {block.text}
                                    </p>
                                ) : (
                                    <div key={index} id={block.id} className="mb-5">
                                        <h2 className="fs-3 fw-bold text-white d-flex align-items-center gap-3 mb-3">
                                            <span className="icon-box">
                                                <i className="fa-solid fa-camera text-orange"></i>
                                            </span>
                                            {block.title}
                                        </h2>
                                        <p className="text-secondary fs-6">
                                            {block.body}
                                        </p>
                                    </div>
                                )
                            )}
                        </div>

                        {/* tags */}
                        <div className="p-4 bg-dark rounded-3 border border-secondary mt-5">
                            <div className="d-flex align-items-center gap-3 mb-3">
                                <div className="icon-box">
                                    <i className="fa-solid fa-tags text-orange"></i>
                                </div>
                                <h3 className="fw-bold text-white">الوسوم</h3>
                            </div>
                            <div className="d-flex flex-wrap gap-2">
                                {post.tags.map((tag, i) => (
                                    <span key={i} className="tag-pill">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* share blog */}
                        <div className="p-4 bg-dark rounded-3 border border-secondary mt-4">
                            <div className="d-flex justify-content-between flex-wrap gap-3 mb-3">
                                <div className="d-flex align-items-center gap-3">
                                    <div className="icon-box">
                                        <i className="fa-solid fa-share-nodes text-orange"></i>
                                    </div>
                                    <h3 className="fw-bold text-white">شارك المقال</h3>
                                </div>
                                <div className="d-flex gap-2">
                                    <button className="share-btn twitter">
                                        <i className="fa-brands fa-x-twitter"></i>
                                    </button>
                                    <button className="share-btn linkedin">
                                        <i className="fa-brands fa-linkedin-in"></i>
                                    </button>
                                    <button className="share-btn whatsapp">
                                        <i className="fa-brands fa-whatsapp"></i>
                                    </button>
                                    <button className="share-btn link">
                                        <i className="fa-solid fa-link"></i>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* author data */}
                        <div className="author-box mt-4">
                            <div className="d-flex flex-column flex-sm-row align-items-center align-items-sm-start gap-4">

                                <img
                                    src={post.author.avatar}
                                    alt={post.author.name}
                                    className="author-avatar"
                                />

                                <div className="author-info text-center text-sm-end flex-fill">
                                    <span className="author-label">كاتب المقال</span>
                                    <h3 className="author-name">{post.author.name}</h3>
                                    <p className="author-role">{post.author.role}</p>
                                    <p className="author-bio">
                                        مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.
                                    </p>
                                </div>

                            </div>
                        </div>

                    </div>


                    <aside className="col-lg-4 order-1 order-lg-2">
                        <div className="sticky-top">
                            <div className="p-4 bg-dark rounded-3 border border-secondary mb-4">
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <div className="icon-box">
                                        <i className="fa-solid fa-list text-orange"></i>
                                    </div>
                                    <h3 className="fw-bold text-white">محتويات المقال</h3>
                                </div>
                                <nav className="d-flex flex-column gap-2">
                                    {contentData
                                        .filter((block) => block.type === "section")
                                        .map((section, index) => (
                                            <a
                                                key={index}
                                                href={`#${section.id}`}
                                                className="content-link"
                                            >
                                                <span className="content-index">{index + 1}</span>
                                                {section.title}
                                            </a>
                                        ))}
                                </nav>
                            </div>

                            {/* معلومات إضافية */}
                            <div className="post-meta-box">
                                <div className="row g-3">

                                    <div className="col-6">
                                        <div className="meta-item text-center">
                                            <i className="fa-regular fa-clock meta-icon"></i>
                                            <p className="meta-value">{post.readTime}</p>
                                            <p className="meta-label">وقت القراءة</p>
                                        </div>
                                    </div>

                                    <div className="col-6">
                                        <div className="meta-item text-center">
                                            <i className="fa-regular fa-calendar meta-icon"></i>
                                            <p className="meta-value">{post.date}</p>
                                            <p className="meta-label">تاريخ النشر</p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                            {/* subscribe */}
                            <div className="mt-3 subscribe-box">
                                <div className="text-center">

                                    <div className="subscribe-icon">
                                        <i className="fa-solid fa-envelope"></i>
                                    </div>

                                    <h3 className="subscribe-title">لا تفوّت جديدنا</h3>
                                    <p className="subscribe-text">
                                        اشترك للحصول على أحدث المقالات
                                    </p>

                                    <Link to="/blog" className="subscribe-btn">
                                        تصفح المزيد
                                    </Link>

                                </div>
                            </div>

                        </div>
                    </aside>
                </div>
            </section>

        </div>

    );
};

export default BlogContentMain;





