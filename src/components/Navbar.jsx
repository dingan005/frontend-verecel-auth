import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { token, logout } = useContext(AuthContext);

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        background: "#1e293b",
        color: "white",
      }}
    >
      <h2 style={{ margin: 0, fontSize: "20px" }}>Auth App 🔐</h2>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link style={linkStyle} to="/">
          Home
        </Link>

        {!token ? (
          <>
            <Link style={linkStyle} to="/signup">
              Signup
            </Link>
            <Link style={linkStyle} to="/login">
              Login
            </Link>
          </>
        ) : (
          <>
            <Link style={linkStyle} to="/dashboard">
              Dashboard
            </Link>
            <button style={btnStyle} onClick={logout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "16px",
  fontWeight: "500",
};

const btnStyle = {
  background: "#ef4444",
  border: "none",
  padding: "8px 15px",
  borderRadius: "6px",
  color: "white",
  cursor: "pointer",
  fontWeight: "600",
};

export default Navbar;
