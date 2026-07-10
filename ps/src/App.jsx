import React, { useState } from "react";

function AuthForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill in all fields.");
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
    } else if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
    } else {
      setError("");
      alert("Authentication Successful!");
    }
  };

  // Background Style
  const pageStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    fontFamily: "Segoe UI, sans-serif",
  };

  // Login Card
  const cardStyle = {
    width: "360px",
    background: "#fff",
    padding: "35px",
    borderRadius: "15px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.25)",
    textAlign: "center",
  };

  const titleStyle = {
    marginBottom: "10px",
    color: "#333",
    fontSize: "30px",
    fontWeight: "bold",
  };

  const subtitleStyle = {
    color: "#666",
    marginBottom: "25px",
    fontSize: "15px",
  };

  const inputStyle = {
    width: "100%",
    padding: "13px",
    marginBottom: "18px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontSize: "16px",
    outline: "none",
    transition: "0.3s",
    boxSizing: "border-box",
  };

  const buttonStyle = {
    width: "100%",
    padding: "13px",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  };

  const errorStyle = {
    color: "#e63946",
    marginTop: "15px",
    fontWeight: "bold",
    fontSize: "14px",
  };

  const footerStyle = {
    marginTop: "20px",
    color: "#666",
    fontSize: "14px",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>Welcome</h1>
        <p style={subtitleStyle}>Sign in to your account</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />

          <button
            type="submit"
            style={buttonStyle}
            onMouseOver={(e) =>
              (e.target.style.background = "#3730a3")
            }
            onMouseOut={(e) =>
              (e.target.style.background = "#4f46e5")
            }
          >
            Login
          </button>
        </form>

        {error && <p style={errorStyle}>{error}</p>}

        <div style={footerStyle}>
          Don't have an account? <b>Register</b>
        </div>
      </div>
    </div>
  );
}

export default AuthForm;