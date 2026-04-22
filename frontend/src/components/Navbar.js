import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        🎓 TeamBoard
      </Link>
      <ul className="navbar-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/add-member">Add Member</Link>
        </li>
        <li>
          <Link to="/view-members">View Members</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
