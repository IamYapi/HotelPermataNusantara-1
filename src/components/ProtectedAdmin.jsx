import { Navigate } from "react-router-dom";

const ProtectedAdmin = ({ children }) => {
  const auth = JSON.parse(localStorage.getItem("auth"));

  if (!auth || auth.role !== "admin") {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedAdmin;
