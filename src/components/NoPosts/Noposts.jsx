import React from "react";
import "./NoPosts.css";

const NoPosts = ({ resetFilters }) => {
    return (
        <div className="text-center filter-section py-5 no-posts">

            <div className="icon-wrapper mx-auto mb-4 d-flex align-items-center justify-content-center rounded-circle">
                <i className="fa-regular fa-face-frown text-secondary fa-3x"></i>
            </div>


            <h3 className="fw-bold text-white mb-3">لا توجد مقالات</h3>


            <p className="text-secondary mb-4">
                حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه.
            </p>

            <button
                className="filter-btn d-inline-flex justify-content-center border-0  fw-semibold px-3 py-2 text-white   align-items-center gap-2"
                onClick={resetFilters}
            >
                <i className="fa-solid fa-rotate"></i>
                إعادة تعيين الفلاتر
            </button>
        </div>
    );
};

export default NoPosts;
