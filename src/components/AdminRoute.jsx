import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminRoute = ({ children }) => {
  const { isAuthenticated, role, user } = useAuth();
  const location = useLocation();

  // Kalau belum login, lempar ke login dan simpan tujuan
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Cek role dari context dulu, fallback ke user.role kalau ada
  const currentRole = role || user?.role;

  // Kalau bukan admin, balik ke home
  if (currentRole !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;
