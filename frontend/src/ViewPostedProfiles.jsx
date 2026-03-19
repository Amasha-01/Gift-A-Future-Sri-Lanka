import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function ViewPostedProfiles({ onBack, user }) {
  const [profiles, setProfiles] = useState([]);
  const [editingProfile, setEditingProfile] = useState(null);
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [rawData, setRawData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const ngoId = user?.ngoId || localStorage.getItem("username") || "NGO User";

  useEffect(() => {
    fetchProfiles();
  }, [ngoId]);

  const fetchProfiles = async (retryCount = 0) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `http://localhost:5003/api/profiles/ngo/${encodeURIComponent(ngoId)}`
      );
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      const data = await response.json();
      setRawData(data);
      setProfiles(data);
      if (data.length === 0) setError(`No profiles found for NGO: ${ngoId}.`);
    } catch (error) {
      if (retryCount < 2) setTimeout(() => fetchProfiles(retryCount + 1), 1000);
      else setError("Error fetching profiles. Please check the backend or try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This will permanently delete the profile.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (!confirm.isConfirmed) return;

    try {
      const response = await fetch(`http://localhost:5003/api/profiles/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setProfiles((prev) => prev.filter((profile) => profile.id !== id));
        Swal.fire("Deleted!", "Profile deleted successfully.", "success");
      } else {
        const errorData = await response.json();
        Swal.fire("Error!", errorData.message || "Failed to delete profile.", "error");
      }
    } catch (error) {
      Swal.fire("Error!", "Error deleting profile.", "error");
    }
  };

  const handleEdit = (profile) => {
    setEditingProfile(profile);
    setFormData({ ...profile, image: null, document: null });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e, type) => {
    if (type === "image") setFormData({ ...formData, image: e.target.files[0] });
    else if (type === "document") setFormData({ ...formData, document: e.target.files[0] });
  };

  const validateForm = () => {
    if (!formData.name.trim()) return "Name is required.";
    if (!formData.age || isNaN(formData.age) || formData.age <= 0) return "Valid age is required.";
    if (!formData.gender.trim()) return "Gender is required.";
    if (!formData.region.trim()) return "Region is required.";
    if (!formData.category.trim()) return "Category is required.";
    if (!formData.shortStory.trim()) return "Short story is required.";
    if (!formData.fullStory.trim()) return "Full story is required.";
    return null;
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const validationError = validateForm();
    if (validationError) {
      Swal.fire("Error!", validationError, "error");
      setIsSubmitting(false);
      return;
    }

    const data = new FormData();
    data.append(
      "profile",
      new Blob(
        [
          JSON.stringify({
            name: formData.name,
            age: formData.age,
            gender: formData.gender,
            region: formData.region,
            category: formData.category,
            shortStory: formData.shortStory,
            fullStory: formData.fullStory,
            ngoId: ngoId,
          }),
        ],
        { type: "application/json" }
      )
    );

    if (formData.image instanceof File) data.append("image", formData.image);
    if (formData.document instanceof File) data.append("document", formData.document);

    try {
      const response = await fetch(`http://localhost:5003/api/profiles/${editingProfile.id}`, {
        method: "PUT",
        body: data,
      });

      if (response.ok) {
        const updatedProfile = await response.json();
        setProfiles((prev) =>
          prev.map((profile) => (profile.id === updatedProfile.id ? updatedProfile : profile))
        );
        setEditingProfile(null);
        setFormData(null);
        Swal.fire("Success!", "Profile updated successfully.", "success");
      } else {
        const errorData = await response.json();
        Swal.fire("Error!", errorData.message || "Failed to update profile.", "error");
      }
    } catch (error) {
      Swal.fire("Error!", "Error updating profile. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (editingProfile) {
    return (
      <div style={{ maxWidth: "500px", margin: "0 auto", padding: "20px" }}>
        <h2>Edit Profile</h2>
        <form onSubmit={handleUpdate} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <label>
            <b>Name</b>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              style={inputStyle}
              required
            />
          </label>
          <label>
            <b>Age</b>
            <input type="number" name="age" value={formData.age} onChange={handleInputChange} style={inputStyle} required />
          </label>
          <label>
            <b>Gender</b>
            <input type="text" name="gender" value={formData.gender} onChange={handleInputChange} style={inputStyle} required />
          </label>
          <label>
            <b>Region</b>
            <input type="text" name="region" value={formData.region} onChange={handleInputChange} style={inputStyle} required />
          </label>
          <label>
            <b>Category</b>
            <input type="text" name="category" value={formData.category} onChange={handleInputChange} style={inputStyle} required />
          </label>
          <label>
            <b>Short Story</b>
            <textarea name="shortStory" value={formData.shortStory} onChange={handleInputChange} rows="4" style={textareaStyle} required></textarea>
          </label>
          <label>
            <b>Full Story</b>
            <textarea name="fullStory" value={formData.fullStory} onChange={handleInputChange} rows="4" style={textareaStyle} required></textarea>
          </label>
          <label>
            <b>Image Upload</b>
            <input type="file" onChange={(e) => handleFileChange(e, "image")} style={inputStyle} accept="image/*" />
          </label>
          <label>
            <b>Supporting Documents</b>
            <input type="file" onChange={(e) => handleFileChange(e, "document")} style={inputStyle} accept=".pdf" />
          </label>
          <button type="submit" style={updateBtn} disabled={isSubmitting}>
            {isSubmitting ? "Updating..." : "Update"}
          </button>
          <button onClick={() => setEditingProfile(null)} style={backBtn}>
            Cancel
          </button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Posted Child Profiles (NGO: {ngoId})</h2>

      {loading && <p style={{ textAlign: "center", fontSize: "18px" }}>Loading profiles...</p>}
      {error && <p style={{ textAlign: "center", color: "red", fontSize: "18px" }}>{error}</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
        {profiles.map((child) => (
          <div
            key={child.id}
            style={{
              width: "300px",
              backgroundColor: "#fff",
              borderRadius: "8px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              textAlign: "center",
              paddingBottom: "20px",
            }}
          >
            <img
              src={child.image ? `http://localhost:5003/uploads/${child.image}` : `${import.meta.env.BASE_URL}img/placeholder.jpg`}
              alt={child.name}
              style={{ width: "100%", maxHeight: "300px", objectFit: "contain", borderTopLeftRadius: "8px", borderTopRightRadius: "8px" }}
            />
            <div style={{ padding: "10px" }}>
              <p><strong>Name -</strong> {child.name}</p>
              <p><strong>Age -</strong> {child.age} years</p>
              <p><strong>Region -</strong> {child.region}</p>
              <p><strong>Admin Status -</strong> {child.adminStatus}</p>
              <p><strong>Gov Status -</strong> {child.govStatus}</p>
            </div>
            <div>
              <button style={updateBtn} onClick={() => handleEdit(child)}>Update</button>
              <button style={deleteBtn} onClick={() => handleDelete(child.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button onClick={onBack} style={backBtn}>← Back to Dashboard</button>
      </div>
    </div>
  );
}

const inputStyle = { width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #ccc" };
const textareaStyle = { width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #ccc" };
const updateBtn = { backgroundColor: "#f1c40f", color: "#fff", padding: "10px 20px", fontSize: "16px", fontWeight: "bold", border: "none", borderRadius: "6px", margin: "10px 5px 0", cursor: "pointer" };
const deleteBtn = { backgroundColor: "#e74c3c", color: "#fff", padding: "10px 20px", fontSize: "16px", fontWeight: "bold", border: "none", borderRadius: "6px", margin: "10px 5px 0", cursor: "pointer" };
const backBtn = { backgroundColor: "#3498db", color: "#fff", padding: "12px 24px", fontSize: "16px", border: "none", borderRadius: "6px", cursor: "pointer" };
