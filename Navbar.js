import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={{ padding: "10px", background: "#222", color: "white" }}>
      <Link to="/" style={{ marginRight: "10px", color: "white" }}>
        Login
      </Link>
      <Link to="/register" style={{ color: "white" }}>
        Register
      </Link>
    </div>
  );
}

export default Navbar;
