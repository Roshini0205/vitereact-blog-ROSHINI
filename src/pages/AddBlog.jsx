import { useState } from "react";

export default function AddBlog({ blogs, setBlogs }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBlog = { id: blogs.length + 1, title, description: desc, image };
    setBlogs([...blogs, newBlog]);
    setTitle("");
    setDesc("");
    setImage("");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "30px auto", background: "white", padding: "20px", borderRadius: "8px" }}>
      <h2>Add Blog</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <textarea
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          rows="4"
          style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <input
          type="file"
          onChange={(e) => {
            const reader = new FileReader();
            reader.onload = () => setImage(reader.result);
            reader.readAsDataURL(e.target.files[0]);
          }}
        />
        <button
          type="submit"
          style={{
            background: "green",
            color: "white",
            padding: "10px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add Blog
        </button>
      </form>
    </div>
  );
}
