import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_BASE = "http://localhost:5000";

function ViewMembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API_BASE}/members`)
      .then((res) => {
        setMembers(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load members. Make sure the backend server is running.");
        setLoading(false);
      });
  }, []);

  const getInitials = (name) => {
    if (!name) return "?";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  if (loading) {
    return (
      <div className="state-container">
        <div className="state-icon">⏳</div>
        <div className="state-title">Loading members...</div>
        <div className="state-desc">Fetching data from the server</div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1 className="page-title">Team Members</h1>
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 className="page-title">Team Members</h1>
          <p className="page-subtitle">
            {members.length > 0
              ? `${members.length} member${members.length > 1 ? "s" : ""} registered`
              : "No members yet"}
          </p>
        </div>
        <Link to="/add-member" className="btn-primary">
          + Add Member
        </Link>
      </div>

      {members.length === 0 ? (
        <div className="state-container">
          <div className="state-icon">👥</div>
          <div className="state-title">No members added yet</div>
          <div className="state-desc" style={{ marginBottom: "1.5rem" }}>
            Start by adding your first team member
          </div>
          <Link to="/add-member" className="btn-primary">
            + Add First Member
          </Link>
        </div>
      ) : (
        <div className="members-grid">
          {members.map((member) => (
            <div key={member._id} className="member-card">
              {member.image ? (
                <img
                  src={`${API_BASE}/uploads/${member.image}`}
                  alt={member.name}
                  className="member-card-image"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
              ) : null}
              <div
                className="member-card-avatar"
                style={{ display: member.image ? "none" : "flex" }}
              >
                {getInitials(member.name)}
              </div>

              <div className="member-card-name">{member.name}</div>
              <div className="member-card-role">{member.role}</div>

              {member.department && (
                <div style={{
                  fontSize: "0.78rem",
                  color: "#9a938d",
                  marginBottom: "1rem",
                  background: "#f5f2ee",
                  display: "inline-block",
                  padding: "0.2rem 0.65rem",
                  borderRadius: "20px",
                }}>
                  {member.department}
                </div>
              )}

              <Link to={`/members/${member._id}`} className="btn-outline" style={{ fontSize: "0.82rem", padding: "0.5rem 1rem" }}>
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewMembersPage;
