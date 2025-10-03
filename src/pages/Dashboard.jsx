import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    if (storedUser) {
      setUsername(storedUser);
    } else {
      navigate("/"); // Redirect if no username found
    }
  }, [navigate]);

  const containerStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "20px"
  };

  const cardStyle = {
    background: "white",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
    width: "100%",
    maxWidth: "450px",
    textAlign: "center"
  };

  const titleStyle = {
    color: "#333",
    marginBottom: "20px",
    fontSize: "32px",
    fontWeight: "600"
  };

  const welcomeStyle = {
    color: "#555",
    fontSize: "18px",
    marginBottom: "30px",
    padding: "20px",
    background: "#f8f9fa",
    borderRadius: "8px",
    border: "2px solid #e9ecef"
  };

  const usernameStyle = {
    color: "#667eea",
    fontSize: "24px",
    fontWeight: "700",
    margin: "10px 0"
  };

  const buttonStyle = {
    background: "linear-gradient(135deg, #dc3545 0%, #c82333 100%)",
    color: "white",
    border: "none",
    padding: "12px 30px",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    width: "100%",
    maxWidth: "200px"
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Dashboard</h2>
        <div style={welcomeStyle}>
          <p>Welcome back!</p>
          <p style={usernameStyle}>{username} 🎉</p>
          <p>You have successfully logged in to your dashboard.</p>
        </div>
        <button
          onClick={() => {
            localStorage.removeItem("username");
            navigate("/");
          }}
          style={buttonStyle}
          onMouseOver={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 5px 15px rgba(220, 53, 69, 0.4)";
          }}
          onMouseOut={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "none";
          }}
          onMouseDown={(e) => {
            e.target.style.transform = "translateY(0)";
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;