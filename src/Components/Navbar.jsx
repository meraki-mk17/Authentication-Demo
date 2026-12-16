import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../Hooks/useAuth";

function Navbar() {
  const { loggedUser, dispatch } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    dispatch({ type: "LOGOUT" });
    localStorage.removeItem("loggedUser");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <span className="brand">MyApp</span>
      <div className="nav-links">
        {loggedUser ? (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <button className="btn btn-outline" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;