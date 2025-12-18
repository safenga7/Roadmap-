import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="nav">
      <div className="brand">React Roadmap Tracker</div>

      <div className="links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/components">Components</NavLink>
        <NavLink to="/state">State</NavLink>
        <NavLink to="/lists">Lists</NavLink>
        <NavLink to="/rendering">Rendering</NavLink>
        <NavLink to="/styling">Styling</NavLink>
        <NavLink to="/router">Router</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;