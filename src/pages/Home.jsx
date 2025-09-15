import { Link } from "react-router-dom";

export default function Home({ blogs }) {
  return (
    <div>
      <h1 style={{ color: "#333" }}>All Blogs</h1>
      {blogs.map((blog) => (
        <div
          key={blog.id}
          style={{
            background: "white",
            borderRadius: "8px",
            padding: "15px",
            marginBottom: "15px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h2>{blog.title}</h2>
          <p>{blog.description.substring(0, 50)}...</p>
          <Link to={`/blog/${blog.id}`} style={{ color: "#0077cc" }}>
            Read More
          </Link>
        </div>
      ))}
    </div>
  );
}
