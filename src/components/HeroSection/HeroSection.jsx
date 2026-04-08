import React from "react";
import "./HeroSection.css";
import { Link, NavLink } from "react-router-dom";

const HeroSection = () => {
    return (
        <section className="hero-section hero-grid-bg py-5 d-flex align-items-center position-relative overflow-hidden">


            <div className="blob blob-orange"></div>
            <div className="blob blob-yellow"></div>
            <div className="blob blob-center"></div>

            <div className="container z-2 position-relative">
                
                <div className="row justify-content-center text-center">
                    <div className="col-lg-9">

                        <div className="section-label d-inline-flex py-2 px-3  rounded-pill   align-items-center gap-2 mb-4 ">
                            <span className="ping-wrapper d-inline-flex position-relative ms-2">
                                <span className="ping-circle position-absolute rounded-circle"></span>
                                <span className="ping-dot rounded-circle"></span>
                            </span>


                            <span className="text-white ">مرحباً بك في عدسة</span>
                        </div>


                        <h1 className="section-title fw-bold text-white mb-4">
                            اكتشف <span className="gradient-text">فن</span>
                            <br />
                            التصوير الفوتوغرافي
                        </h1>


                        <p className="text-secondary mb-5 mx-auto" >
                            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
                        </p>


                        <div className="d-inline-flex flex-column flex-sm-row justify-content-center gap-3 mb-5">
                            <Link to="/blog" className="explore-btn text-decoration-none text-white rounded-pill d-flex align-items-center gap-2">
                                استكشف المقالات
                                <i className="explore-arrow fa-solid  fa-arrow-left"></i>
                            </Link>
                            <Link to="/blog" className=" text-decoration-none  know-more btn-outline-light rounded-pill  px-4 py-2 d-flex align-items-center gap-2">
                                <i className="fa-solid fa-circle-info "></i>
                                اعرف المزيد
                            </Link>
                        </div>


                        <div className="row g-3 justify-content-center">
                            <div className="col-6 col-md-3">
                                <div className="stat-card text-center">
                                    <i className="fa-solid fa-newspaper text-orange fs-3 mb-2"></i>
                                    <h3 className="fw-bold gradient-text mb-0">+50</h3>
                                    <small className="text-secondary">مقالة</small>
                                </div>
                            </div>

                            <div className="col-6 col-md-3">
                                <div className="stat-card text-center">
                                    <i className="fa-solid fa-users text-orange fs-3 mb-2"></i>
                                    <h3 className="fw-bold gradient-text mb-0">+10ألف</h3>
                                    <small className="text-secondary">قارئ</small>
                                </div>
                            </div>

                            <div className="col-6 col-md-3">
                                <div className="stat-card text-center">
                                    <i className="fa-solid fa-folder-open text-orange fs-3 mb-2"></i>
                                    <h3 className="fw-bold gradient-text mb-0">4</h3>
                                    <small className="text-secondary">تصنيفات</small>
                                </div>
                            </div>

                            <div className="col-6 col-md-3">
                                <div className="stat-card text-center">
                                    <i className="fa-solid fa-pen-nib text-orange fs-3 mb-2"></i>
                                    <h3 className="fw-bold gradient-text mb-0">6</h3>
                                    <p className="text-secondary">كاتب</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
