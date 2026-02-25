import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { token } = useContext(AuthContext);

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Dashboard 🔒</h2>

        <p style={textStyle}>
          Welcome! This is a <b>Protected Page</b>.
        </p>

        <p style={subTextStyle}>
          Only authenticated users can access this dashboard.
        </p>

        <p style={tokenStyle}>
          Token Status: <span style={{ color: "green" }}>Valid ✅</span>
        </p>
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
  width: "450px",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
  textAlign: "center",
};

const titleStyle = {
  marginBottom: "15px",
  color: "#1e293b",
};

const textStyle = {
  fontSize: "16px",
  color: "#334155",
  marginBottom: "10px",
};

const subTextStyle = {
  fontSize: "14px",
  color: "#64748b",
  marginBottom: "20px",
};

const tokenStyle = {
  fontSize: "14px",
  padding: "10px",
  borderRadius: "8px",
  background: "#e0f2fe",
  color: "#0369a1",
};

export default Dashboard;
