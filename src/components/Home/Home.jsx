import HeroSection from './../HeroSection/HeroSection';
import postsData from "./../../posts.json"
import ChoosenBlog from '../ChoosenBlog/ChoosenBlog';
import CategoriesSection from './../CategoriesSection/CategoriesSection';
import LatestBlogs from './../LatestBlogs/LatestBlogs';
import NewsletterSection from './../NewsletterSection/NewsletterSection';
const Home = () => {

  const data = postsData.posts
  const counts = postsData.categories
  const featureBLogs = data.filter(elem => elem.featured === true)
  const latestBlogs = data.filter(elem => elem.id >= 4 && elem.id <= 6)

  console.log("counts", counts);
  console.log("latestBlogs", latestBlogs)
  console.log('featureblog', featureBLogs);

  return (
    <>
      <HeroSection />
      <ChoosenBlog posts={featureBLogs} />
      <CategoriesSection categoriesWithCount={counts} />
      <LatestBlogs latestBlogs={latestBlogs} />
      <NewsletterSection />
    </>
  )
}

export default Home
