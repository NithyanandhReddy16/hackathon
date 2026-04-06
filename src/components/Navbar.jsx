import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">Hackathon Dashboard</div>
      <nav className="nav-links">
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/register-group">Register Group</NavLink>
        <NavLink to="/enter-marks">Enter Marks</NavLink>
        <NavLink to="/leaderboard">Leaderboard</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
