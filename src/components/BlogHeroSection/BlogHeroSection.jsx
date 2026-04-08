import React from "react";
import "./BlogHeroSection.css";

const BlogHeroSection = () => {
    return (
        <section className="blog-hero position-relative overflow-hidden py-5">

            <div className="hero-grid-bg"></div>

            <div className="hero-blobs">
                <div className="blob blob-orange"></div>
                <div className="blob blob-yellow"></div>
            </div>

            <div className="container position-relative text-center">
                <span className="section-label  d-inline-flex align-items-center gap-2 mb-4">
                    <i className="fa-regular fa-newspaper"></i>
                    مدونتنا
                </span>

                <h1 className="section-title fw-bold text-white mb-4">
                    استكشف <span className="gradient-text">مقالاتنا</span>
                </h1>

                <p className="hero-subtitle mx-auto">
                    اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
                </p>
            </div>

        </section>
    );
};

export default BlogHeroSection;
