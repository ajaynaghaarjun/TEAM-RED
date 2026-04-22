import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const API_BASE = "http://localhost:5000";

function MemberDetailsPage() {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API_BASE}/members/${id}`)
      .then((res) => {
        setMember(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Member not found or the server is unavailable.");
        setLoading(false);
      });
  }, [id]);

  const getInitials = (name) => {
    if (!name) return "?";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="state-container">
        <div className="state-icon">⏳</div>
        <div className="state-title">Loading member details...</div>
        <div className="state-desc">Please wait</div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <Link to="/view-members" className="back-link">← Back to Members</Link>
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  return (
    <div>
      <Link to="/view-members" className="back-link">
        ← Back to Members
      </Link>

      <div className="detail-card">
        {/* Header: Image + Name + Role */}
        <div className="detail-header">
          {member.image ? (
            <img
              src={`${API_BASE}/uploads/${member.image}`}
              alt={member.name}
              className="detail-image"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
          ) : null}
          <div
            className="detail-avatar"
            style={{ display: member.image ? "none" : "flex" }}
          >
            {getInitials(member.name)}
          </div>

          <div>
            <h1 className="detail-name">{member.name}</h1>
            <p className="detail-role">{member.role}</p>
            {member.department && (
              <span className="detail-department">{member.department}</span>
            )}
          </div>
        </div>

        {/* Info Fields */}
        <div className="detail-fields">
          <div>
            <div className="detail-field-label">Email</div>
            <div className="detail-field-value">
              {member.email || <span style={{ color: "#b0aaa4" }}>—</span>}
            </div>
          </div>
          <div>
            <div className="detail-field-label">Contact</div>
            <div className="detail-field-value">
              {member.contact || <span style={{ color: "#b0aaa4" }}>—</span>}
            </div>
          </div>
          <div>
            <div className="detail-field-label">Student ID</div>
            <div className="detail-field-value">
              {member.studentId || <span style={{ color: "#b0aaa4" }}>—</span>}
            </div>
          </div>
          <div>
            <div className="detail-field-label">Year of Study</div>
            <div className="detail-field-value">
              {member.year || <span style={{ color: "#b0aaa4" }}>—</span>}
            </div>
          </div>
          <div>
            <div className="detail-field-label">Member Since</div>
            <div className="detail-field-value">{formatDate(member.createdAt)}</div>
          </div>
        </div>

        {/* Bio */}
        {member.bio && (
          <div className="detail-bio-section">
            <div className="detail-bio-label">About</div>
            <p className="detail-bio-text">{member.bio}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MemberDetailsPage;
