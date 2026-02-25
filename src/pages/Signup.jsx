import { useState } from "react";
import { signupUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await signupUser(form);
      alert("Signup Successful!");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Signup 📝</h2>
        <p style={subTextStyle}>Create your account</p>

        <form onSubmit={handleSignup} style={formStyle}>
          <input
            style={inputStyle}
            type="text"
            name="name"
            placeholder="Enter Name"
            onChange={handleChange}
            required
          />

          <input
            style={inputStyle}
            type="email"
            name="email"
            placeholder="Enter Email"
            onChange={handleChange}
            required
          />

          <input
            style={inputStyle}
            type="password"
            name="password"
            placeholder="Enter Password"
            onChange={handleChange}
            required
          />

          <button style={btnStyle}>Signup</button>
        </form>
      </div>
    </div>
  );
};

const containerStyle = {
  height: "80vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f1f5f9",
};

const cardStyle = {
  background: "white",
  padding: "40px",
  borderRadius: "12px",
  width: "380px",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
  textAlign: "center",
};

const titleStyle = {
  marginBottom: "8px",
  color: "#1e293b",
};

const subTextStyle = {
  marginBottom: "20px",
  color: "#64748b",
  fontSize: "14px",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #cbd5e1",
  fontSize: "15px",
  outline: "none",
};

const btnStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  background: "#16a34a",
  color: "white",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer",
};

export default Signup;
