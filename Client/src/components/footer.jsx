import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-light text-center py-3 mt-auto">
      <small>
        © {new Date().getFullYear()} AI Voice Agent Platform. All rights
        reserved.
      </small>
    </footer>
  );
};

export default Footer;
