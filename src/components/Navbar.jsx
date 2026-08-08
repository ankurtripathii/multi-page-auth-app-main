import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
// import "./Navbar.css"; // optional styling

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
        Home
      </NavLink>
      <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
        About
      </NavLink>

      {user ? (
        <>
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active" : "")}>
            Dashboard
          </NavLink>
          <NavLink to={`/profile/${user.name}`} className={({ isActive }) => (isActive ? "active" : "")}>
            Profile
          </NavLink>
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <>
          <NavLink to="/login" className={({ isActive }) => (isActive ? "active" : "")}>
            Login
          </NavLink>
          <NavLink to="/signup" className={({ isActive }) => (isActive ? "active" : "")}>
            Signup
          </NavLink>
        </>
      )}
    </nav>
  );
};

export default Navbar;