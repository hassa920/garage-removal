import BlogHero from "../components/BlogSection/BlogHero";
import BlogGrid from "../components/BlogSection/BlogGrid";

export const metadata = {
  title: "Blogs | Axel Asbestos Removal Manchester Ltd",
  description: "Read our latest blogs on asbestos removal — domestic, commercial, and industrial.",
};

const BlogsPage = () => {
  return (
    <main>
      <BlogHero title="Blogs" />
      <BlogGrid />
    </main>
  );
}

export default BlogsPage;