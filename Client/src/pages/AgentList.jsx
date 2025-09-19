import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AgentList = () => {
  const navigate = useNavigate();
  const [agents, setAgents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newAgent, setNewAgent] = useState({
    name: "",
    description: "",
    trainingData: "",
    status: "Active",
  });

  // Fetch agents from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/agents")
      .then((res) => setAgents(res.data))
      .catch((err) => console.error("Error fetching agents:", err));
  }, []);

  const openModal = () => setShowModal(true);
  const closeModal = () => {
    setShowModal(false);
    setNewAgent({
      name: "",
      description: "",
      trainingData: "",
      status: "Active",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewAgent((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddAgent = (e) => {
    e.preventDefault();
    if (!newAgent.name.trim() || !newAgent.description.trim()) {
      alert("Please fill out all fields.");
      return;
    }

    axios
      .post("http://localhost:5000/api/agents", newAgent)
      .then((res) => {
        setAgents((prev) => [...prev, res.data]);
        closeModal();
      })
      .catch((err) => console.error("Error adding agent:", err));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this agent?")) {
      axios
        .delete(`http://localhost:5000/api/agents/${id}`)
        .then(() => setAgents((prev) => prev.filter((a) => a._id !== id)))
        .catch((err) => console.error("Error deleting agent:", err));
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <div className="container py-5 bg-light flex-grow-1">
        <div className="d-flex justify-content-between align-items-center mb-5 alert alert-primary">
          <h4>AI Agents List</h4>
          <button
            className="btn btn-primary rounded-pill px-4"
            onClick={openModal}
          >
            <i className="bi bi-plus-circle me-1"></i> Add Agent
          </button>
        </div>

        <div className="row g-4">
          {agents.map((agent) => (
            <div key={agent._id} className="col-md-4">
              <div className="card h-100 shadow-lg border-0 rounded-4 overflow-hidden">
                <div className="card-body d-flex flex-column p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="card-title fw-semibold text-primary mb-0">
                      {agent.name}
                    </h5>
                    <span
                      className={`badge px-3 py-2 ${
                        agent.status === "Active" ? "bg-success" : "bg-danger"
                      }`}
                    >
                      {agent.status}
                    </span>
                  </div>
                  <p className="card-text text-muted small mb-4 flex-grow-1">
                    {agent.description}
                  </p>
                  <div className="mt-auto d-flex gap-2">
                    <button
                      className="btn btn-danger btn-sm rounded-pill"
                      onClick={() => handleDelete(agent._id)}
                    >
                      <i className="bi bi-trash me-1"></i> Delete
                    </button>
                    <button
                      className="btn btn-info btn-sm text-white rounded-pill ms-auto"
                      onClick={() => navigate(`/agents/${agent._id}`)}
                    >
                      <i className="bi bi-eye me-1"></i> View
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />

      {showModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          role="dialog"
          aria-modal="true"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered" role="document">
            <form className="modal-content" onSubmit={handleAddAgent}>
              <div className="modal-header">
                <h5 className="modal-title">Add New Agent</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={closeModal}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Agent Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={newAgent.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    name="description"
                    value={newAgent.description}
                    onChange={handleChange}
                    rows={3}
                    required
                  ></textarea>
                </div>
                <div className="mb-3">
                  <label className="form-label">Training Data</label>
                  <textarea
                    className="form-control"
                    name="trainingData"
                    value={newAgent.trainingData}
                    onChange={handleChange}
                    rows={4}
                  ></textarea>
                </div>
                <div className="mb-3">
                  <label className="form-label">Status</label>
                  <select
                    className="form-select"
                    name="status"
                    value={newAgent.status}
                    onChange={handleChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Training">Training</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary rounded-pill"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary rounded-pill">
                  Add Agent
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgentList;
