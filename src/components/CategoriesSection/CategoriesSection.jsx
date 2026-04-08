import React from 'react'
import "./CategoriesSection.css"
import Categories from '../Categories/Categories'
const CategoriesSection = ({ categoriesWithCount }) => {

    return (
        <>
            <section className='py-5  bg-dark text-white border-top border-bottom border-secondary'>
                <div className="container">

                    <div className='text-center'>
                        <div className="section-label d-inline-flex py-2 px-3 rounded-pill   align-items-center gap-2 mb-4 ">
                            <span className="ping-wrapper d-inline-flex position-relative ms-2">
                                <span className="ping-circle position-absolute rounded-circle"></span>
                                <span className="ping-dot rounded-circle "></span>
                            </span>


                            <span className="text-orange">التصنيفات</span>
                        </div>

                        <h2 className="text-white section-title fw-bold">استكشف حسب الموضوع</h2>
                        <p className="text-secondary">
                            اعثر على محتوى مصمم حسب اهتماماتك
                        </p>
                    </div>


                    <div className="row g-2">
                        {
                            categoriesWithCount.map((count) => (
                                <Categories key={count.name} count={count} />
                            ))
                        }
                        
                    </div>

                </div>
            </section>

        </>
    )
}

export default CategoriesSection
