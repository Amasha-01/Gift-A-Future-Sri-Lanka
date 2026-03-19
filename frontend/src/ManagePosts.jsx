import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";

export default function ManagePosts({ onBack }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("http://localhost:5003/api/profiles");
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      console.error("Error fetching posts:", err);
      setError("Error fetching profiles. Please try again.");
      Swal.fire("Error", "Failed to fetch profiles. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5003/api/profiles/${id}/admin-status`, {
        method: "PUT",
        headers: { "Content-Type": "text/plain" },
        body: newStatus.toUpperCase(),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Unknown error");
      }
      setPosts((prev) =>
        prev.map((post) =>
          post.id === id ? { ...post, adminStatus: newStatus.toUpperCase() } : post
        )
      );
      Swal.fire("Success", `Profile ${newStatus.toUpperCase()} successfully!`, "success");
    } catch (err) {
      console.error("Error updating status:", err);
      Swal.fire("Error", `Failed to update status: ${err.message}`, "error");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "20px" }}>
        Child Profiles - Gift A Future
      </h2>

      {loading && <p style={{ textAlign: "center" }}>Loading profiles...</p>}
      {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

      {posts.length === 0 && !loading && !error && (
        <p style={{ textAlign: "center", fontSize: "18px" }}>No profiles available.</p>
      )}

      {posts.length > 0 && (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th>ChildID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Region</th>
              <th>Category Of Need</th>
              <th>Short Story</th>
              <th>Full Story</th>
              <th>Image</th>
              <th>Supporting Documents</th>
              <th>Status</th>
              <th>Actions</th>
              <th>NGOID</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>{post.childId}</td>
                <td>{post.name}</td>
                <td>{post.age}</td>
                <td>{post.gender}</td>
                <td>{post.region}</td>
                <td>{post.category}</td>
                <td>{post.shortStory}</td>
                <td>{post.fullStory}</td>
                <td>
                  {post.image ? (
                    <img
                      src={`http://localhost:5003/uploads/${post.image}`}
                      alt={post.name}
                      style={{ width: "100px", height: "100px", objectFit: "cover" }}
                    />
                  ) : (
                    "No Image"
                  )}
                </td>
                <td>
                  {post.document ? (
                    <a
                      href={`http://localhost:5003/uploads/${post.document}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Document
                    </a>
                  ) : (
                    "No Document"
                  )}
                </td>
                <td>{post.adminStatus}</td>
                <td>
                  <button style={approveBtn} onClick={() => handleStatusChange(post.id, "APPROVED")}>Approve</button>
                  <button style={pendingBtn} onClick={() => handleStatusChange(post.id, "PENDING")}>Pending</button>
                  <button style={rejectBtn} onClick={() => handleStatusChange(post.id, "REJECTED")}>Reject</button>
                </td>
                <td>{post.ngoId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div style={{ marginTop: "20px" }}>
        <button onClick={onBack} style={backBtn}>← Back to Dashboard</button>
      </div>
    </div>
  );
}

// Styles
const tableStyle = { width: "100%", borderCollapse: "collapse", backgroundColor: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" };
const approveBtn = { backgroundColor: "#2ecc71", color: "#fff", padding: "6px 12px", marginRight: "4px", border: "none", borderRadius: "4px", cursor: "pointer" };
const pendingBtn = { backgroundColor: "#f1c40f", color: "#fff", padding: "6px 12px", marginRight: "4px", border: "none", borderRadius: "4px", cursor: "pointer" };
const rejectBtn = { backgroundColor: "#e74c3c", color: "#fff", padding: "6px 12px", border: "none", borderRadius: "4px", cursor: "pointer" };
const backBtn = { backgroundColor: "#3498db", color: "#fff", padding: "8px 16px", border: "none", borderRadius: "4px", cursor: "pointer" };
