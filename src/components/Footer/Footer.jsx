import React from 'react'
import { NavLink } from 'react-router-dom';
import style from "./Footer.module.css"
const Footer = () => {
    return (
        <>
            <div className={`border-top ${style.footer_bg}`}>
                <div className="container py-4">
                    <div className="row g-4">
                        {/* عدسة content */}
                        <div className="col-md-4 col-sm-6 col-lg-3">
                            <NavLink className='text-decoration-none'>
                                <div className='d-flex align-items-center gap-3'>
                                    <div className={`d-flex justify-content-center align-items-end  ${style.logo_box}`}><span className='fs-2 mb-1 text-white'>ع</span></div>
                                    <span className='text-white fw-bold fs-4'>عدسة</span>
                                </div>
                            </NavLink>
                            <p className="text-secondary">
                                مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
                            </p>

                            <div className="d-flex gap-2">
                                <a className={style.social_link} href="https://twitter.com/adasah" >
                                    <i className="fa-brands fa-x-twitter"></i>
                                </a>
                                <a className={style.social_link} href="https://github.com/adasah">
                                    <i className='fa-brands fa-github'></i>
                                </a>
                                <a className={style.social_link} href="https://linkedin.com/company/adasah">
                                    <i className='fa-brands fa-linkedin'></i>
                                </a>
                                <a className={style.social_link} href="https://youtube.com/@adasah">
                                    <i className='fa-brands fa-youtube'></i>
                                </a>
                            </div>

                        </div>
                        {/* استكشف content */}

                        <div className="col-md-4 col-sm-6 col-lg-3 ">
                            <h3 className="explore-title d-flex align-items-center gap-2 mb-4 text-white fw-semibold">
                                <span className={`${style.explore_line}`}></span>
                                استكشف
                            </h3>
                            <ul className="list-unstyled explore-list">
                                <li className='mb-3'>
                                    <NavLink to="/" className={`${style.explore_link}`}>
                                        <i className={`fa-solid fa-chevron-right ${style.explore_arrow}`}></i>الرئيسية
                                    </NavLink>
                                </li>

                                <li className='mb-3'>
                                    <NavLink to="/blog" className={`${style.explore_link}`}>
                                        <i className={`fa-solid fa-chevron-right ${style.explore_arrow}`}></i> المدونة
                                    </NavLink>
                                </li>
                            </ul>
                        </div>
                        {/* التصنيفات content */}

                        <div className="col-md-4 col-sm-6 col-lg-3 ">
                            <h3 className="explore-title d-flex align-items-center gap-2 mb-4 text-white fw-semibold">
                                <span className={`${style.explore_line}`}></span>
                                التصنيفات
                            </h3>

                            <ul className="list-unstyled explore-list">
                                <li className='mb-3'>
                                    <NavLink to="/blog?category=إضاءة" className={`${style.explore_link}`}>
                                        <i className={`fa-solid fa-chevron-right ${style.explore_arrow}`}></i>إضاءة
                                    </NavLink>
                                </li>

                                <li className='mb-3'>
                                    <NavLink to="/blog?category=بورتريه" className={`${style.explore_link}`}>
                                        <i className={`fa-solid fa-chevron-right ${style.explore_arrow}`}></i> بورترية
                                    </NavLink>
                                </li>
                                <li className='mb-3'>
                                    <NavLink to="/blog?category=مناظر طبيعية" className={`${style.explore_link}`}>
                                        <i className={`fa-solid fa-chevron-right ${style.explore_arrow}`}></i> مناظر طبيعية
                                    </NavLink>
                                </li>
                                <li className='mb-3'>
                                    <NavLink to="/blog?category=تقنيات" className={`${style.explore_link}`}>
                                        <i className={`fa-solid fa-chevron-right ${style.explore_arrow}`}></i> تقنيات
                                    </NavLink>
                                </li>
                            </ul>
                        </div>

                        {/*  ابقى على اطلاع content*/}

                        <div className="col-md-4 col-sm-6 col-lg-3 ">
                            <h3 className=" explore-title d-flex align-items-center gap-2 mb-4 text-white fw-semibold">
                                <span className={` ${style.explore_line}`}></span>
                                ابقى على اطلاع
                            </h3>

                            <p className="text-secondary">اشترك للحصول على أحدث المقالات والتحديثات.</p>
                            <form className="d-flex flex-column">
                                <div className="position-relative">
                                    <input type="email" className={` mb-3 ${style.newsletter_input}`} placeholder="أدخل بريدك الإلكتروني" />
                                </div>

                                <button type="submit" className={`text-white ${style.newsletter_btn}`}>
                                    اشترك
                                </button>
                            </form>

                        </div>
                    </div>
                </div>

                <div className="container py-2">
                    <div className='row  border-top'>
                        <div className='d-felx justify-content-between   g-3 align-items-center'>
                            <p className="text-secondary">© 2026 عدسة. صنع بكل <i className="fa-solid fa-heart color: text-orange-600"></i> جميع الحقوق محفوظة.</p>
                        </div>

                    </div>
                </div>


            </div>
        </>
    )
}

export default Footer
