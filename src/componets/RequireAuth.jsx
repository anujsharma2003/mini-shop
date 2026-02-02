import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";
import React from "react";

const RequireAuth = ({ children }) => {
  const location = useLocation();
  const authState = useSelector((state) => state.auth.isAuthenticated);
  return authState ? (
    children
  ) : (
    <Navigate to="/login" state={{ from: location }} />
  );
};

export default RequireAuth;
