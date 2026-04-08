import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css'
import Layout from './components/Layout/Layout';
import Home from './components/Home/Home';
import Blog from './components/Blog/Blog';
import postsData from './posts.json'
import BlogContent from './components/BlogContent/BlogContent';
import BlogParent from './components/BlogParent/BlogParent';
import NotFound from './components/NotFound/NotFound';

function App() {
  const posts = postsData.posts
  const router = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },

        {
          path: "blog",
          element: <BlogParent />,
          children: [
            { index: true, element: <Blog /> },
            ...posts.map((post) => ({
              path: post.slug,
              element: <BlogContent post={post} />,
            })),
          ],
        },
        { path: "*", element: <NotFound/> }
      ]
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App
