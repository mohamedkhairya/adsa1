import BlogContentHero from "../BlogContentHero/BlogContentHero";
import BlogContentMain from '../BlogContentMain/BlogContentMain';
import SuggestedPosts from './../SuggestedPosts/SuggestedPosts';




const BlogContent = ({ post }) => {

   

    return (
        <>
            <BlogContentHero post={post} />
            <BlogContentMain post={post} />
            <SuggestedPosts category={post.category} currentSlug={post.slug} />

        </>


    )
}


export default BlogContent

