import { Outlet, NavLink } from "react-router-dom";
import useAuth from "../Hooks/useAuth";

function Dashboard() {
  const { loggedUser } = useAuth();

  return (
    <div className="container">
      <div className="card dashboard-header">
        <h1>Dashboard</h1>
        <h2>Welcome, {loggedUser?.name}!</h2>
        <p className="subtitle">{loggedUser?.email}</p>
      </div>

      <div className="tabs">
        <NavLink to="profile">Profile</NavLink>
        <NavLink to="settings">Settings</NavLink>
      </div>

      <div className="card">
        <Outlet />
      </div>
    </div>
  );
}

export default Dashboard;