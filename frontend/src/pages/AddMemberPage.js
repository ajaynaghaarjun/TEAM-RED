import React, { useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000";

function AddMemberPage() {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    email: "",
    contact: "",
    department: "",
    bio: "",
    studentId: "",
    year: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const validate = () => {
    if (!formData.name.trim()) return "Full Name is required.";
    if (!formData.role.trim()) return "Role is required.";
    if (!formData.email.trim()) return "Email is required.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) return "Please enter a valid email address.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setLoading(true);

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });
      if (imageFile) {
        data.append("image", imageFile);
      }

      await axios.post(`${API_BASE}/members`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccessMsg("Member added successfully! You can add another member or view all members.");
      setFormData({
        name: "",
        role: "",
        email: "",
        contact: "",
        department: "",
        bio: "",
        studentId: "",
        year: "",
      });
      setImageFile(null);
      setImagePreview(null);
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="page-title">Add Team Member</h1>
      <p className="page-subtitle">Fill in the details below to register a new team member.</p>

      <div className="form-wrapper">
        {successMsg && <div className="alert alert-success">{successMsg}</div>}
        {errorMsg && <div className="alert alert-error">{errorMsg}</div>}

        <form onSubmit={handleSubmit} noValidate>
          {/* Profile Image Upload */}
          <div className="form-group">
            <label className="form-label">Profile Photo</label>
            <label className="file-upload-label">
              <span>📷</span>
              <span>{imageFile ? imageFile.name : "Click to upload a profile photo"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
            </label>
            {imagePreview && (
              <div className="file-preview">
                <img src={imagePreview} alt="Preview" />
              </div>
            )}
          </div>

          {/* Full Name */}
          <div className="form-group">
            <label className="form-label" htmlFor="name">
              Full Name <span style={{ color: "#a07060" }}>*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-input"
              placeholder="e.g. Arjun Sharma"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          {/* Role & Department in a row */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="role">
                Role <span style={{ color: "#a07060" }}>*</span>
              </label>
              <input
                type="text"
                id="role"
                name="role"
                className="form-input"
                placeholder="e.g. Frontend Developer"
                value={formData.role}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="department">
                Department / Designation
              </label>
              <input
                type="text"
                id="department"
                name="department"
                className="form-input"
                placeholder="e.g. Computer Science"
                value={formData.department}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email Address <span style={{ color: "#a07060" }}>*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="e.g. arjun@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          {/* Contact & Year in a row */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="contact">
                Contact Number
              </label>
              <input
                type="text"
                id="contact"
                name="contact"
                className="form-input"
                placeholder="e.g. +91 98765 43210"
                value={formData.contact}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="year">
                Year of Study
              </label>
              <select
                id="year"
                name="year"
                className="form-select"
                value={formData.year}
                onChange={handleChange}
              >
                <option value="">Select year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="PG - 1st Year">PG - 1st Year</option>
                <option value="PG - 2nd Year">PG - 2nd Year</option>
              </select>
            </div>
          </div>

          {/* Student ID */}
          <div className="form-group">
            <label className="form-label" htmlFor="studentId">
              Student ID
            </label>
            <input
              type="text"
              id="studentId"
              name="studentId"
              className="form-input"
              placeholder="e.g. CS2021045"
              value={formData.studentId}
              onChange={handleChange}
            />
          </div>

          {/* Bio */}
          <div className="form-group">
            <label className="form-label" htmlFor="bio">
              About / Bio
            </label>
            <textarea
              id="bio"
              name="bio"
              className="form-textarea"
              placeholder="A short introduction about this team member..."
              value={formData.bio}
              onChange={handleChange}
              rows={4}
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Adding Member..." : "Add Member"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddMemberPage;
