import React from "react";
import "./Categories.css";
import { Link } from "react-router-dom";

const categoriesIcon = {
    "إضاءة": "fa-sun",
    "بورتريه": "fa-user",
    "مناظر طبيعية": "fa-mountain-sun",
    "تقنيات": "fa-sliders",
    "معدات": "fa-tools",
};

const Categories = ({ count }) => {
    return (
        <>
            
                <div  className="col-6 col-md-3">
                    <Link
                        to={`/blog?category=${count.name}`}
                        className="category-card  d-block overflow-hidden  position-relative p-4 rounded-4 text-decoration-none"
                    >
                        <div className="category-hover-bg" ></div>


                        <div className="position-relative">

                            <div className="category-icon-box d-flex justify-content-center align-items-center rounded mb-3">
                                <i className={`fa-solid ${categoriesIcon[count.name]}`}></i>
                            </div>

                            <h5 className=" text-white mb-1">{count.name}</h5>


                            <p className="text-secondary">{count.count} مقالة</p>


                            <div className="category-arrow position-absolute d-flex align-items-center justify-content-center">
                                <i className="fa-solid  fa-chevron-left"></i>

                            </div>
                        </div>
                    </Link>
                </div>
           
        </>
    );
};

export default Categories;
