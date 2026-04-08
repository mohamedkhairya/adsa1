
import "./BlogFilter.css"
const BlogFilter = ({ searchTerm, setSearchTerm, categories, activeCategory, setActiveCategory }) => {
    return (
        <div className="position-sticky filter-section py-3 border-bottom">
            <div className="container">
                <div className="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-3">

                    {/* Search */}
                    <div className="position-relative flex-grow-1">
                        <input
                            placeholder="ابحث في المقالات..."
                            className="w-100 px-5 py-3 input-dark rounded-3"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            type="text"
                        />
                        <i className="fa-solid fa-search search-icon"></i>
                    </div>

                    {/* Categories */}
                    <div className="d-flex flex-wrap justify-content-center  gap-2">
                        <button
                            className={`btn-dark rounded-4 px-3 py-2 fw-medium ${activeCategory === "جميع المقالات" ? "active" : ""}`}
                            onClick={() => setActiveCategory("جميع المقالات")}
                        >
                            جميع المقالات
                        </button>

                        {categories.map((elem) => (
                            <button
                                key={elem.name}
                                className={`btn-dark rounded-4 px-3 py-2 fw-medium ${activeCategory === elem.name ? "active" : ""}`}
                                onClick={() => setActiveCategory(elem.name)}
                            >
                                {elem.name}
                            </button>
                        ))}
                    </div>

                </div>
            </div>
        </div>

    );
};


export default BlogFilter
