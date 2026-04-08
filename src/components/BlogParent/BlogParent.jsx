import React from 'react'
import { Outlet } from 'react-router-dom';

const BlogParent = () => {
    return (
        <div>

            <Outlet />
        </div>
    )
}

export default BlogParent
