import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <header className="navbar">

      <div className="logo">

        <span className="logo-icon">☀️</span>

        <h1>Weatherly</h1>

      </div>

      <nav>

        <ul className="nav-links">

          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "active" : ""
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </li>

        </ul>

      </nav>

    </header>
  );
}

export default Navbar;