import React, { useState } from "react";
import logo from "../assets/logo.png";
import { NavLink, useNavigate } from "react-router-dom";
import { FaUser } from "react-icons/fa";

function Navbar({ user, setOpenAuth, handleLogout }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleUserClick = (e) => {
    if (!user) {
      e.preventDefault();
      setOpenAuth(true);
    } else {
      e.preventDefault();
      navigate("/dashboard");
    }
  };

  const handleCreateClick = (e) => {
    if (!user) {
      e.preventDefault();
      setOpenAuth(true);
    }
  };

  return (
    <nav className="bg-gradient-to-r from-slate-50 to-sky-300 shadow-lg shadow-black/70">
      <div className="container px-6 py-4 mx-auto">
        <div className="flex items-center justify-between">

          {/* LOGO */}
          <a href="#">
            <img className="w-auto h-7 shadow-md shadow-black/50" src={logo} alt="" />
          </a>

          {/* MOBILE HAMBURGER */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setOpen(!open)}
              className="text-gray-700 focus:outline-none"
            >
              {open ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-7 h-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-7 h-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
                </svg>
              )}
            </button>
          </div>

          {/* MENU (Desktop) */}
          <div className="hidden lg:flex lg:items-center lg:gap-10">
            <NavLinks
              handleCreateClick={handleCreateClick}
              handleUserClick={handleUserClick}
              user={user}
              handleLogout={handleLogout}
            />
          </div>
        </div>

        {/* MOBILE DROPDOWN MENU */}
        {open && (
          <div className="lg:hidden mt-4 bg-white shadow-md rounded-lg p-5 space-y-6">
            <NavLinks
              handleCreateClick={handleCreateClick}
              handleUserClick={handleUserClick}
              user={user}
              handleLogout={handleLogout}
              isMobile
              closeMenu={() => setOpen(false)}
            />
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

/* ---------------- NAVLINKS SEPARATED FOR CLEAN CODE ---------------- */

function NavLinks({ handleCreateClick, handleUserClick, user, handleLogout, isMobile, closeMenu }) {
  const linkClasses = ({ isActive }) =>
    isActive
      ? "text-[20px] font-bold underline text-gray-600"
      : "cursor-pointer hover:text-gray-500 hover:underline";

  return (
    <div className={`flex ${isMobile ? "flex-col gap-5" : "flex-row gap-12 text-black"} text-center`}>

      <NavLink to="/" onClick={closeMenu} className={linkClasses}>
        HOME
      </NavLink>

      <NavLink to="/about" onClick={closeMenu} className={linkClasses}>
        ABOUT
      </NavLink>

      <NavLink to="/create" onClick={(e) => { handleCreateClick(e); closeMenu && closeMenu(); }} className={linkClasses}>
        CREATE QR
      </NavLink>

      <NavLink to="/qr" onClick={closeMenu} className={linkClasses}>
        QR'S
      </NavLink>

      <NavLink to="/contact" onClick={closeMenu} className={linkClasses}>
        CONTACT
      </NavLink>

      {/* USER ICON */}
      <NavLink
        to="/dashboard"
        onClick={(e) => {
          handleUserClick(e);
          closeMenu && closeMenu();
        }}
        className={({ isActive }) =>
          isActive
            ? "text-[20px] font-bold underline text-gray-600"
            : "cursor-pointer text-[24px] hover:text-gray-600"
        }
      >
        <FaUser />
      </NavLink>

      {/* LOGOUT */}
      {user && (
        <button
          onClick={() => {
            handleLogout();
            window.location.href = "/";
          }}
          className="px-3 py-1 rounded-md bg-red-500 text-white hover:bg-red-600 transition"
        >
          Logout
        </button>
      )}
    </div>
  );
}
