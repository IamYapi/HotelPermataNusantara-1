import { Link } from "react-router-dom";
import "../style/SidebarProfile.css";

const SidebarProfile = ({ isOpen, onClose, user, onLogout }) => {
  return (
    <>
      {isOpen && <div className="profile-overlay" onClick={onClose}></div>}

      <div className={`profile-sidebar ${isOpen ? "open" : ""}`}>
        <div className="profile-header">
          <h3>Profile</h3>
          <button onClick={onClose}>✕</button>
        </div>

        {user ? (
          <div className="profile-content">
            <p>
              <strong>Nama:</strong> {user.name}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>

            {/* sesuai request: hanya Logout */}
            <button
              className="logout-btn"
              onClick={() => {
                onLogout?.();
                onClose?.();
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="profile-content">
            <p>Silakan login atau daftar terlebih dahulu</p>

            <Link to="/login" className="profile-btn" onClick={onClose}>
              Login
            </Link>

            <Link to="/register" className="profile-btn outline" onClick={onClose}>
              Register
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default SidebarProfile;
