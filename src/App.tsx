import { BlogCard } from "./components/BlogCard";
import "./App.css";

function App() {
  const blogs = [
    {
      id: 1,
      title: "Sample Blog 1",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum ac nulla et nisl tincidunt tincidunt. Integer euismod..."
    },
    {
      id: 2,
      title: "Sample Blog 2",
      content:
        "Second blog content is also here. This is a longer paragraph to test the Read more functionality..."
    }
  ];

  return (
    <div className="container">
      <h1>My Blog</h1>
      {blogs.map((blog) => (
        <BlogCard key={blog.id} title={blog.title} content={blog.content} />
      ))}
    </div>
  );
}

export default App;
