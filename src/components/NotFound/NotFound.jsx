import React from 'react'
import "./NotFound.css"
import { Link } from 'react-router-dom'

const NotFound = () => {
    return (
        <section className="hero-section hero-grid-bg py-5 d-flex align-items-center position-relative overflow-hidden">

            <div className="blob  blob-orange"></div>
            <div className="blob  blob-yellow"></div>
            <div className="blob  blob-center"></div>
            <div className="text-center z-2 px-3 mx-auto" >



                <div className="position-relative mb-4">
                    <h1 className="display-1 fw-black gradient-text mb-0">404</h1>

                </div>

                <div className="position-relative mx-auto mb-4 circle-container">
                    <div className="circle-bg"></div>
                    <div className="d-flex align-items-center justify-content-center position-absolute inset-0">
                        <i className="fa-solid fa-exclamation-triangle fa-3x text-warning"></i>
                    </div>
                    <div className="circle-dot top-dot"></div>
                    <div className="circle-dot bottom-dot"></div>
                </div>

                <h2 className="h3 fw-bold text-white mb-3">
                    عفواً! الصفحة غير موجودة
                </h2>
                <p className="text-secondary mb-4">
                    الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.
                </p>

                {/* الأزرار */}
                <div className="d-flex flex-column flex-sm-row justify-content-center gap-2 mb-4">
                    <Link to="/" className=" explore-btn text-decoration-none text-white d-flex align-items-center gap-2">
                        <i className="fa-solid fa-home"></i> الذهاب للرئيسية
                    </Link>
                    <Link to="/blog" className="know-more text-decoration-none rounded p-1 d-flex align-items-center gap-2">
                        <i className="fa-solid fa-book"></i> تصفح المقالات
                    </Link>
                </div>

                {/* روابط مساعدة */}
                <div className="pt-3 border-top border-secondary">
                    <p className="small text-secondary mb-2">قد تجد هذه مفيدة:</p>
                    <div className="d-flex flex-wrap justify-content-center gap-2 small">
                        <Link to="/blog" className="text-warning text-decoration-none">المدونة</Link>
                        <span className="text-secondary">•</span>

                        <Link to="/" className="text-warning text-decoration-none">الرئيسية</Link>

                    </div>
                </div>

            </div>



        </section>
    )
}

export default NotFound
