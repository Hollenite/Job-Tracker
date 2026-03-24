import { NavLink } from 'react-router-dom';
import { MdWork, MdDashboard, MdAnalytics } from 'react-icons/md';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <NavLink to="/" className="navbar-brand">
          <MdWork className="navbar-logo-icon" />
          <span>Smart Job Tracker</span>
        </NavLink>
        <div className="navbar-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <MdDashboard /> Dashboard
          </NavLink>
          <NavLink
            to="/applications"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <MdWork /> Applications
          </NavLink>
          <NavLink
            to="/analytics"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <MdAnalytics /> Analytics
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
