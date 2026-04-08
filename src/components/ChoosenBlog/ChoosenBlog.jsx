import React from 'react'
import FeaturedPosts from './../FeaturedPosts/FeaturedPosts';
import { Link } from 'react-router-dom';
import "./ChoosenBlog.css"

const ChoosenBlog = ({ posts }) => {
    return (
        <section className='py-5 position-relative  bg-choosen-blog'>
            <div className="position-absolute top-0 end-0 h-100 bg-gradient-side"></div>

            <div className="container position-relative">

                {/* Header */}
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3 mb-5">
                    <div>
                        <div className="section-label d-inline-flex py-2 px-3 rounded-pill   align-items-center gap-2 mb-4 ">
                            <span className="ping-wrapper d-inline-flex position-relative ms-2">
                                <span className="ping-circle position-absolute rounded-circle"></span>
                                <span className="ping-dot rounded-circle "></span>
                            </span>


                            <span className="text-orange">مميز</span>
                        </div>

                        <h2 className="text-white section-title fw-bold">مقالات مختارة</h2>
                        <p className="text-secondary">
                            محتوى منتقى لبدء رحلة تعلمك
                        </p>
                    </div>

                    <Link to="/blog" className="rounded-3 text-decoration-none show-all-posts  text-white d-inline-flex align-items-center gap-2">
                        عرض الكل
                        <i className="fa-solid fa-chevron-left"></i>
                    </Link>
                </div>
                <FeaturedPosts posts={posts} />


            </div>
        </section>
    )
}

export default ChoosenBlog
