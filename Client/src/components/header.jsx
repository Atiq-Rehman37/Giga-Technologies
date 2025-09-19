import { useNavigate, Link } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

const Header = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  return (
    <nav className="navbar navbar-dark bg-dark text-light px-3">
      <Link to={"/dashboard"} className="text-decoration-none">
        <span className="navbar-brand mb-0 h1">AI Voice Agent Platform</span>
      </Link>
      <button
        className="btn btn-outline-light d-flex align-items-center"
        onClick={handleLogout}
      >
        <FaSignOutAlt className="me-2" />
        Logout
      </button>
    </nav>
  );
};

export default Header;
