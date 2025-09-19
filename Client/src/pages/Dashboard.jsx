import React, { useContext } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaRobot, FaPhoneAlt, FaChartLine } from "react-icons/fa";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return (
      <div className="container d-flex flex-column justify-content-center align-items-center min-vh-100">
        <h3 className="alert alert-primary">Please login first.</h3>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />

      <main className="container py-4 flex-grow-1" role="main">
        <section className="card shadow border-0 mb-4">
          <div className="card-body text-center">
            <h3 className="mb-3">
              Welcome, {user.name}{" "}
              <span aria-label="waving hand" role="img">
                👋
              </span>
            </h3>
            <p className="text-muted mb-0">Here’s your account overview:</p>
            <ul
              className="list-group list-group-flush mt-3"
              aria-label="User details"
            >
              <li className="list-group-item">
                <strong>Email:</strong> {user.email}
              </li>
            </ul>
          </div>
        </section>

        <h5 className="mb-3">Quick Actions</h5>
        <div className="row g-4">
          <article className="col-md-4">
            <div className="card shadow-sm text-center p-3 h-100 d-flex flex-column">
              <div
                className="d-flex justify-content-center align-items-center mb-3"
                style={{ height: "60px" }}
              >
                <FaRobot
                  size={40}
                  className="text-primary"
                  aria-hidden="true"
                />
              </div>
              <h6>Manage Agents</h6>
              <p className="text-muted small">
                Create and configure your AI voice agents.
              </p>
              <Link
                to="/agents"
                className="btn btn-outline-primary btn-sm"
                aria-label="Manage Agents"
              >
                Manage Agents
              </Link>
            </div>
          </article>

          <article className="col-md-4">
            <div className="card shadow-sm text-center p-3 h-100 d-flex flex-column">
              <div
                className="d-flex justify-content-center align-items-center mb-3"
                style={{ height: "60px" }}
              >
                <FaPhoneAlt
                  size={40}
                  className="text-success"
                  aria-hidden="true"
                />
              </div>
              <h6>Call Simulation</h6>
              <p className="text-muted small">
                Test calls with your AI agents in real time.
              </p>
              <Link
                className="btn btn-outline-success btn-sm"
                disabled
                aria-disabled="true"
                title="Coming Soon"
              >
                Comming Soon
              </Link>
            </div>
          </article>

          <article className="col-md-4">
            <div className="card shadow-sm text-center p-3 h-100 d-flex flex-column">
              <div
                className="d-flex justify-content-center align-items-center mb-3"
                style={{ height: "60px" }}
              >
                <FaChartLine
                  size={40}
                  className="text-warning"
                  aria-hidden="true"
                />
              </div>
              <h6>Analytics</h6>
              <p className="text-muted small">
                View call performance and success rates.
              </p>
              <Link
                className="btn btn-outline-warning btn-sm"
                aria-label="Analytics"
              >
                Comming Soon
              </Link>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
