import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Swal from "sweetalert2";

export default function Goverment({ user, onTabChange, activeTab, onSponsorClick, onSignOut }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async (retryCount = 0) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("http://localhost:5003/api/profiles/admin-approved");
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      const data = await response.json();
      const pendingPosts = data.filter(
        (post) => post.adminStatus.toLowerCase() === "approved" && post.govStatus.toLowerCase() === "pending"
      );
      setPosts(pendingPosts);
      if (pendingPosts.length === 0) setError("No profiles pending government approval.");
    } catch (err) {
      console.error("Error fetching posts:", err);
      if (retryCount < 2) {
        setTimeout(() => fetchPosts(retryCount + 1), 1000);
      } else {
        setError("Error fetching profiles. Please check the backend or try again.");
        Swal.fire("Error", "Failed to fetch profiles. Please try again.", "error");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5003/api/profiles/${id}/gov-status`, {
        method: "PUT",
        headers: { "Content-Type": "text/plain" },
        body: newStatus.toUpperCase(),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Unknown error");
      }
      setPosts((prev) => prev.filter((post) => post.id !== id));
      Swal.fire("Success", `Profile ${newStatus.toUpperCase()} successfully!`, "success");
    } catch (err) {
      console.error("Error updating status:", err);
      Swal.fire("Error", `Failed to update status: ${err.message}`, "error");
    }
  };

  return (
    <>
      <Navbar activeTab={activeTab} onTabChange={onTabChange} onSponsorClick={onSponsorClick} />

      <div style={{ padding: "40px" }}>
        <h2 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "20px" }}>
          Government Dashboard - Child Profiles
        </h2>

        <div style={{ marginBottom: "20px" }}>
          <button onClick={() => fetchPosts()} style={refreshBtn} disabled={loading}>
            {loading ? "Loading..." : "Refresh Profiles"}
          </button>
        </div>

        {loading && <p style={{ textAlign: "center" }}>Loading profiles...</p>}
        {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

        {!loading && posts.length === 0 && !error && (
          <p style={{ textAlign: "center", fontSize: "18px" }}>
            No profiles pending government approval.
          </p>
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
                <th>Category</th>
                <th>Short Story</th>
                <th>Full Story</th>
                <th>Image</th>
                <th>Document</th>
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
                  <td>{post.govStatus}</td>
                  <td>
                    <button style={approveBtn} onClick={() => handleStatusChange(post.id, "APPROVED")}>
                      Approve
                    </button>
                    <button style={rejectBtn} onClick={() => handleStatusChange(post.id, "REJECTED")}>
                      Reject
                    </button>
                  </td>
                  <td>{post.ngoId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div style={{ marginTop: "20px" }}>
          <button onClick={onSignOut} style={backBtn}>
            ← Back / Sign Out
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}

// Styles
const tableStyle = { width: "100%", borderCollapse: "collapse", backgroundColor: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" };
const approveBtn = { backgroundColor: "#2ecc71", color: "#fff", padding: "6px 12px", marginRight: "4px", border: "none", borderRadius: "4px", cursor: "pointer" };
const rejectBtn = { backgroundColor: "#e74c3c", color: "#fff", padding: "6px 12px", marginRight: "4px", border: "none", borderRadius: "4px", cursor: "pointer" };
const refreshBtn = { backgroundColor: "#3498db", color: "#fff", padding: "8px 16px", border: "none", borderRadius: "4px", cursor: "pointer" };
const backBtn = { backgroundColor: "#3498db", color: "#fff", padding: "8px 16px", border: "none", borderRadius: "4px", cursor: "pointer" };
