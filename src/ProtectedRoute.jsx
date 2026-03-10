import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {

  const token = localStorage.getItem("token");

  if (!token) {
    window.location.replace(`${import.meta.env.VITE_FRONTEND_URL}/login`);
  }

  return children;
}