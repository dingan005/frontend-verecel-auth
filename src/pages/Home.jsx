const Home = () => {
  return (
    <div
      style={{
        height: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
          textAlign: "center",
          width: "400px",
        }}
      >
        <h2 style={{ color: "#333", marginBottom: "10px" }}>
          Welcome to Auth App 🔐
        </h2>

        <p style={{ color: "#666", fontSize: "16px" }}>
          This is the Home Page (Public Route)
        </p>

        <p style={{ marginTop: "15px", color: "#444" }}>
          Please Signup or Login to access Dashboard.
        </p>
      </div>
    </div>
  );
};

export default Home;
