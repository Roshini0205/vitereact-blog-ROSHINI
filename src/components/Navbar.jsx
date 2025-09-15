import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav
      style={{
        background: "#222",
        padding: "12px",
        display: "flex",
        gap: "15px",
        borderRadius: "0 0 12px 12px",
      }}
    >
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
      <Link to="/add" style={{ color: "white", textDecoration: "none" }}>Add Blog</Link>
    </nav>
  );
}
