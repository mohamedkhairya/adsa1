import React, { useState } from "react";
import lens from "../../assets/images/logo.png";
import style from "./Navbar.module.css";
import { NavLink } from "react-router-dom";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false); 

    return (
        <nav className={`navbar py-3 navbar-expand-lg ${style.navBgColor}`}>
            <div className="container d-flex justify-content-between align-items-center">
                
                <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
                    <img src={lens} className={style.imgWidth} alt="عدسة" />
                    <div className="d-flex flex-column">
                        <span className="text-white">عدسة</span>
                        <span className={`fs-6 ${style.txtColor}`}>عالم التصوير الفوتوغرافي</span>
                    </div>
                </NavLink>

                <button
                    className="navbar-toggler border-0"
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? (
                        <i className="fa-solid fa-x text-white"></i>
                    ) : (
                        <span className="navbar-toggler-icon"></span>
                    )}
                </button>

                {/* Desktop Menu */}
                <div className="d-none d-lg-flex  align-items-center">
                    <ul
                        className={`navbar-nav d-flex gap-4  m-auto mb-3 mb-lg-0 py-3 px-4 rounded-pill ${style.borderColor} ${style.nav_items_bg}`}
                    >
                        <li className="nav-item ms-2">
                            <NavLink className="nav-link p-2" to="/">
                                الرئيسية
                            </NavLink>
                        </li>
                        <li className="nav-item ms-2">
                            <NavLink className="nav-link p-2" to="/blog">
                                المدونة
                            </NavLink>
                        </li>

                    </ul>
                </div>
                    <div className="d-flex align-items-center d-none d-lg-block">
                        <button className={`mx-3 ${style.btn_search}`}>
                            <i className="fa-solid fa-search"></i>
                        </button>
                        <NavLink className={style.btn_primary} to="/blog">
                            ابدأ القراءة
                        </NavLink>
                    </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div
                        className={`${style.mobile_menu}  d-lg-none w-100 mt-3 p-4 rounded-4 border`}
                    >
                        <div className="d-flex flex-column gap-2">
                            <NavLink
                                className={`nav-link p-2 ${style.mobile_link}`}
                                to="/"
                                onClick={() => setIsOpen(false)}
                            >
                                الرئيسية
                            </NavLink>
                            <NavLink
                                className={`nav-link p-2 ${style.mobile_link}  `}
                                to="/blog"
                                onClick={() => setIsOpen(false)}
                            >
                                المدونة
                            </NavLink>

                            <NavLink
                                className={`${style.mobile_cta} mobile-cta text-center mt-2`}
                                to="/blog"
                                onClick={() => setIsOpen(false)}
                            >
                                ابدأ القراءة
                            </NavLink>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
