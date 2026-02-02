import React from "react";
import { useNavigate } from "react-router-dom";
import error from "../../assets/error.png"
const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <img src={error} alt="err" />
      <button
        onClick={() => navigate("/")}
        style={{ marginTop: "20px", padding: "10px 20px", cursor: "pointer" }}
      >
        Go Back Home
      </button>
    </div>
  );
};

export default NotFound;
