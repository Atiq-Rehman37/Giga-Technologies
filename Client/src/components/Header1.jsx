import React from "react";
import { FaRobot } from "react-icons/fa";
import { Link } from "react-router-dom";

const Header1 = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link
        to={"/"}
        className="navbar-brand d-flex align-items-center"
        href="#"
      >
        <FaRobot className="me-2" /> AI Voice Agent
      </Link>
      <div className="ms-auto">
        <Link to={"/login"} className="btn btn-outline-light me-2">
          Login
        </Link>
        <Link to={"/signup"} className="btn btn-primary">
          Sign Up
        </Link>
      </div>
    </nav>
  );
};

export default Header1;
