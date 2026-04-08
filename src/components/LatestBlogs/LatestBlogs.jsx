import React from 'react'
import "./LatestBlogs.css"
import { Link } from 'react-router-dom'
import LatestBlogsPosts from '../LatestBlogsPosts/LatestBlogsPosts'
const LatestBlogs = ({ latestBlogs }) => {
    return (
        <>
            <section className='py-5 bg-black'>
                <div className="container">
                    <div className='d-flex mb-3 justify-content-between'>
                        <div >
                            <div className="section-label d-inline-flex py-2 px-3 rounded-pill   align-items-center gap-2 mb-4 ">
                                <span className="ping-wrapper d-inline-flex position-relative ms-2">
                                    <span className="ping-circle position-absolute rounded-circle"></span>
                                    <span className="ping-dot rounded-circle "></span>
                                </span>


                                <span className="text-orange">التصنيفات</span>
                            </div>
                            <h2 className="text-white section-title fw-bold">أحدث المقالات</h2>
                            <p className="text-secondary">
                                محتوى جديد طازج من المطبعة
                            </p>

                        </div>
                        <Link
                            to="/blog"
                            className="all-posts-link text-decoration-none d-inline-flex align-items-end gap-2 fw-semibold text-orange"
                        >
                            عرض جميع المقالات
                            <i className="fa-solid fa-arrow-left"></i>
                        </Link>
                    </div>
                    <div className="row g-4">
                        {
                            latestBlogs.map(post => (
                                <LatestBlogsPosts key={post.id} post={post} />
                            ))
                        }
                    </div>

                </div>
            </section>

        </>
    )
}

export default LatestBlogs
