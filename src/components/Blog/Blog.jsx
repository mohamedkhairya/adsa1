import React from 'react'
import { useState } from 'react'

import BlogHeroSection from './../BlogHeroSection/BlogHeroSection';
import BlogFilter from './../BlogFilter/BlogFilter';
import postsData from "../../posts.json";
import BlogsCards from './../BlogsCards/BlogsCards';
import NoPosts from './../NoPosts/Noposts';



const Blog = () => {


    const { posts, categories } = postsData;

    const [searchTerm, setSearchTerm] = useState("");
    const [activeCategory, setActiveCategory] = useState("جميع المقالات");
    const [viewMode, setViewMode] = useState("grid");

    const filteredPosts = posts.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === "جميع المقالات" || post.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    function resetFilters() {
        setSearchTerm("");
        setActiveCategory("جميع المقالات")
    }

    return (
        <>
            <BlogHeroSection />
            <BlogFilter
                categories={categories}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
            />

            {filteredPosts.length == 0 ? <NoPosts resetFilters={resetFilters} /> : <BlogsCards posts={filteredPosts} viewMode={viewMode} setViewMode={setViewMode} />}


        </>
    )
}

export default Blog