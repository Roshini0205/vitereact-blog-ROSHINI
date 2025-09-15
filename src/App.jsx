import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BlogDetail from "./pages/BlogDetail";
import AddBlog from "./pages/AddBlog";

function App() {
  const [blogs, setBlogs] = useState([
    { id: 1, title: "cats", description: "meow meow", image: "" },
  ]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <Router>
        <Navbar />
        <div style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Home blogs={blogs} />} />
            <Route path="/blog/:id" element={<BlogDetail blogs={blogs} />} />
            <Route path="/add" element={<AddBlog blogs={blogs} setBlogs={setBlogs} />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
