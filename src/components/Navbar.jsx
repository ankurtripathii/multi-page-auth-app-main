import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const getNavClass = ({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`;

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <NavLink to="/" end className="brand-link">
          AuthApp
        </NavLink>
      </div>

      <div className="navbar-links">
        <NavLink to="/" end className={getNavClass}>
          Home
        </NavLink>

        <NavLink to="/about" className={getNavClass}>
          About
        </NavLink>

        {user ? (
          <>
            <NavLink
              to="/dashboard"
              className={getNavClass}
            >
              Dashboard
            </NavLink>

            <NavLink
              to={`/profile/${user.id}`}
              className={getNavClass}
            >
              Profile
            </NavLink>

            <button
              type="button"
              className="logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink
              to="/login"
              className={getNavClass}
            >
              Login
            </NavLink>

            <NavLink
              to="/signup"
              className={getNavClass}
            >
              Signup
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}