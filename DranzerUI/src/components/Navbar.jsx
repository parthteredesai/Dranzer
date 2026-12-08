import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="navbar navbar-expand-lg dranzer-navbar">
      <div className="container-fluid dranzer-nav-container">
        <Link className="navbar-brand dranzer-brand" to="/" onClick={closeMenu}>
          <i
            className="fa-brands fa-phoenix-framework dranzer-logo-icon"
            aria-hidden="true"
          ></i>
          <span className="dranzer-brand-text">Dranzer</span>
        </Link>

        <button
          className={`navbar-toggler dranzer-toggler${isMenuOpen ? " is-open" : ""}`}
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-controls="navbarNav"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          <i
            className={`fa-solid ${isMenuOpen ? "fa-xmark" : "fa-bars"}`}
            aria-hidden="true"
          ></i>
        </button>

        <div
          className={`collapse navbar-collapse dranzer-collapse justify-content-end${
            isMenuOpen ? " show" : ""
          }`}
          id="navbarNav"
        >
          <ul className="navbar-nav dranzer-nav-list ms-auto align-items-lg-center">
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link nav-capsule nav-capsule-task${
                    isActive ? " is-active" : ""
                  }`
                }
                to="/createNote"
                onClick={closeMenu}
              >
                <i className="fa-solid fa-plus" aria-hidden="true"></i>
                <span>Add Task</span>
              </NavLink>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link nav-capsule nav-capsule-user"
                to="#"
                onClick={closeMenu}
              >
                <i className="fa-regular fa-circle-user" aria-hidden="true"></i>
                <span>User</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
