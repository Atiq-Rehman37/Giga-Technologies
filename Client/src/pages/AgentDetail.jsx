import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import axios from "axios";

const AgentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [agent, setAgent] = useState(null);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/agents/${id}`)
      .then((res) => setAgent(res.data))
      .catch((err) => console.error("Error fetching agent:", err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAgent((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = () => {
    axios
      .put(`http://localhost:5000/api/agents/${id}`, agent)
      .then((res) => {
        setAgent(res.data);
        setEditMode(false);
        alert("Agent updated successfully!");
      })
      .catch((err) => console.error("Error updating agent:", err));
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this agent?")) {
      axios
        .delete(`http://localhost:5000/api/agents/${id}`)
        .then(() => {
          alert("Agent deleted!");
          navigate("/agents");
        })
        .catch((err) => console.error("Error deleting agent:", err));
    }
  };

  if (!agent) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <div className="container py-4 flex-grow-1">
        <div className="card shadow p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3>{editMode ? "Edit Agent" : agent.name}</h3>
            <div>
              {!editMode && (
                <button
                  className="btn btn-warning me-2"
                  onClick={() => setEditMode(true)}
                >
                  Edit
                </button>
              )}
              <button className="btn btn-danger" onClick={handleDelete}>
                Delete
              </button>
            </div>
          </div>

          {editMode ? (
            <>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  name="name"
                  value={agent.name}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  value={agent.description}
                  onChange={handleChange}
                  className="form-control"
                  rows={3}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Training Data</label>
                <textarea
                  name="trainingData"
                  value={agent.trainingData}
                  onChange={handleChange}
                  className="form-control"
                  rows={5}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Status</label>
                <select
                  name="status"
                  value={agent.status}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Training">Training</option>
                </select>
              </div>
              <button className="btn btn-primary" onClick={handleUpdate}>
                Save
              </button>
              <button
                className="btn btn-secondary mt-2"
                onClick={() => setEditMode(false)}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <p>
                <strong>Description:</strong> {agent.description}
              </p>
              <p>
                <strong>Status:</strong> {agent.status}
              </p>
              <p>
                <strong>Training Data:</strong>
              </p>
              <pre className="bg-light p-3">{agent.trainingData}</pre>
            </>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AgentDetail;
