import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_BASE = "http://localhost:5000";

function HomePage() {
  const [memberCount, setMemberCount] = useState(0);

  useEffect(() => {
    axios
      .get(`${API_BASE}/members`)
      .then((res) => setMemberCount(res.data.length))
      .catch(() => setMemberCount(0));
  }, []);

  return (
    <div>
      <div className="hero">
        <span className="hero-tag">Student Project — 2024</span>
        <h1 className="hero-title">Student Team Members<br />Management App</h1>
        <p className="hero-subtitle">
          A clean and organized platform to manage your academic project team —
          add members, track roles, and view profiles in one place.
        </p>
        <div className="hero-buttons">
          <Link to="/add-member" className="btn-primary">
            + Add Member
          </Link>
          <Link to="/view-members" className="btn-outline">
            View Members
          </Link>
        </div>

        <div className="hero-stats">
          <div>
            <div className="hero-stat-number">{memberCount}</div>
            <div className="hero-stat-label">Total Members</div>
          </div>
          <div>
            <div className="hero-stat-number">1</div>
            <div className="hero-stat-label">Active Team</div>
          </div>
          <div>
            <div className="hero-stat-number">∞</div>
            <div className="hero-stat-label">Possibilities</div>
          </div>
        </div>
      </div>

      <hr className="divider" />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem" }}>
        <div className="card">
          <div style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>📋</div>
          <div style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: "0.4rem", color: "#2c2c2a" }}>
            Manage Members
          </div>
          <div style={{ fontSize: "0.85rem", color: "#6b6660", lineHeight: "1.6" }}>
            Add team members with their profile details, role, department, and contact info.
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>🖼️</div>
          <div style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: "0.4rem", color: "#2c2c2a" }}>
            Profile Photos
          </div>
          <div style={{ fontSize: "0.85rem", color: "#6b6660", lineHeight: "1.6" }}>
            Upload a profile photo for each member to keep the team directory visual and personal.
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>🔍</div>
          <div style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: "0.4rem", color: "#2c2c2a" }}>
            Detailed Profiles
          </div>
          <div style={{ fontSize: "0.85rem", color: "#6b6660", lineHeight: "1.6" }}>
            View a full member profile including bio, contact details, year, and student ID.
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
