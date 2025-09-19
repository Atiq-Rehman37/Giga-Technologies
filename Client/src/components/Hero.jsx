import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="text-center bg-dark text-white py-5">
      <div className="container">
        <h1 className="display-4 fw-bold">Your AI Voice Agent Platform</h1>
        <p className="lead my-4">
          Automate calls, respond instantly, and grow your business with
          AI-powered conversations.
        </p>
        <Link to={"/signup"} className="btn btn-primary btn-lg me-3">
          Get Started
        </Link>
        <a href="#features" className="btn btn-outline-light btn-lg">
          Learn More
        </a>
      </div>
    </section>
  );
};

export default Hero;
