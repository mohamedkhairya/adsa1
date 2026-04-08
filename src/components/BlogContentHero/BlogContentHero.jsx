import React from 'react'
import "./BlogContentHero.css"
import { Link } from 'react-router-dom';
const BlogContentHero = ({ post }) => {
    return (
        <section className="blog-hero position-relative overflow-hidden">

            <img src={post.image} alt={post.title} className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover  " />

            <div className="gradient-top position-absolute top-0 start-0 w-100 h-100"></div>
            <div className="gradient-side position-absolute top-0 start-0 w-100 h-100"></div>
            {/* الـ breadcrumb */}
            <div className="position-absolute top-0 start-0 end-0 mt-4 px-4">
                <nav className="d-inline-flex align-items-center gap-2 px-4 py-2 bg-dark bg-opacity-50 rounded-pill small border border-white border-opacity-10">
                    <Link to="/" className="text-white-50 hover-white">
                        <i className="fa-solid fa-home"></i> </Link>
                    <i className="fa-solid fa-chevron-left text-white-50 small"></i>
                    <Link to="/blog" className="text-white-50 text-decoration-none hover-white"> المدونة </Link>
                    <i className="fa-solid fa-chevron-left text-white-50 small"></i>
                    <span className="text-orange fw-medium text-truncate">{post.category}</span>
                </nav>
            </div>
            {/* المحتوى */}
            <div className=" container position-absolute bottom-0 start-0 end-0 p-4 p-md-5">
                <div className="mx-auto" >
                    {/* الكاتيجوري + التاريخ + وقت القراءة */}
                    <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                        <Link to={`/blog?category=${post.category}`} className="px-3 py-2 bg-orange text-white small fw-bold rounded-pill text-decoration-none" >
                            {post.category} </Link>
                        <div className="d-flex align-items-center gap-4 text-white-50 small">
                            <span className="d-flex align-items-center gap-2"> <i className="fa-regular fa-calendar"></i> {post.date} </span>
                            <span className="d-flex align-items-center gap-2"> <i className="fa-regular fa-clock"></i> {post.readTime} </span>
                        </div>
                    </div>
                    {/* العنوان */}
                    <h1 className="fw-bold text-white mb-4 lh-tight hero-title"> {post.title} </h1>
                    {/* الكاتب */}
                    <div className="d-inline-flex align-items-center gap-3 px-4 py-3 bg-white bg-opacity-10 rounded-3 border border-white border-opacity-10 ">
                        <img src={post.author.avatar} alt={post.author.name} className="rounded-circle object-fit-cover border border-orange" width="56" height="56" />
                        <div>
                            <p className="fw-bold text-white mb-0">{post.author.name}</p>
                            <p className="small text-white-50 mb-0">{post.author.role}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>


    )
}

export default BlogContentHero
