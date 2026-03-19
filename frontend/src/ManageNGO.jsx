import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function ManageNGO({ onBack }) {
  const [ngoList, setNgoList] = useState([]);
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    const fetchNGOs = async () => {
      setLoading(true);
      try {
        const response = await fetch("http://localhost:5001/api/users/all-users", {
          headers: { Authorization: "Basic " + btoa("admin:admin123") },
        });
        if (!response.ok) {
          const text = await response.text();
          throw new Error(`HTTP ${response.status}: ${text}`);
        }
        const data = await response.json();
        setNgoList(data);
        if (data.length === 0) {
          console.warn("No NGOs found.");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        
      } finally {
        setLoading(false);
      }
    };
    fetchNGOs();
  }, []);

  const handleStatusChange = async (userId, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5001/api/users/update-status/${userId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: "Basic " + btoa("admin:admin123"),
        },
        body: new URLSearchParams({ status: newStatus, approvedBy: "admin" }),
      });
      if (!response.ok) {
        const text = await response.text();
        throw new Error(`HTTP ${response.status}: ${text}`);
      }
      setNgoList((prev) =>
        prev.map((ngo) => (ngo.userId === userId ? { ...ngo, status: newStatus } : ngo))
      );
      Swal.fire("Success", `Status updated to ${newStatus}${newStatus === "APPROVED" ? ". Email notification sent." : ""}`, "success");
    } catch (err) {
      console.error("Status update error:", err);
      
    }
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center", fontSize: "28px", fontWeight: "bold", marginBottom: "30px" }}>
        Manage NGO Registrations
      </h2>

      {loading && <p style={{ textAlign: "center", fontSize: "18px", color: "#555" }}>Loading NGOs...</p>}
      {/* Remove error rendering */}
      {/* {error && <p style={{ textAlign: "center", fontSize: "18px", color: "red" }}>{error}</p>} */}

      {!loading && ngoList.length === 0 && (
        <p style={{ textAlign: "center", fontSize: "18px", color: "#555" }}>No NGO registrations found.</p>
      )}

      {ngoList.length > 0 && (
        <div style={{ overflowX: "auto" }}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>User ID</th>
                <th style={thStyle}>Organization Name</th>
                <th style={thStyle}>Address</th>
                <th style={thStyle}>Contact</th>
                <th style={thStyle}>Registered No</th>
                <th style={thStyle}>Certificate</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>User Name</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {ngoList.map((ngo) => (
                <tr key={ngo.userId} style={trStyle}>
                  <td style={tdStyle}>{ngo.userId}</td>
                  <td style={tdStyle}>{ngo.organizationName}</td>
                  <td style={tdStyle}>{ngo.organizationAddress}</td>
                  <td style={tdStyle}>{ngo.contactNumber}</td>
                  <td style={tdStyle}>{ngo.registeredNumber}</td>
                  <td style={tdStyle}>
                    <a
                      href={`http://localhost:5001/api/users/certificate/${ngo.userId}`}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: "#3498db", textDecoration: "underline" }}
                    >
                      View Certificate
                    </a>
                  </td>
                  <td style={tdStyle}>{ngo.email}</td>
                  <td style={tdStyle}>{ngo.userName}</td>
                  <td style={tdStyle}>{ngo.status}</td>
                  <td style={tdStyle}>
                    <div style={{ display: "flex", gap: "5px", justifyContent: "center" }}>
                      <button style={approveBtn} onClick={() => handleStatusChange(ngo.userId, "APPROVED")}>Approve</button>
                      <button style={pendingBtn} onClick={() => handleStatusChange(ngo.userId, "PENDING")}>Pending</button>
                      <button style={rejectBtn} onClick={() => handleStatusChange(ngo.userId, "REJECTED")}>Reject</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button onClick={onBack} style={backBtn}>← Back to Dashboard</button>
      </div>
    </div>
  );
}

// Styles
const tableStyle = { width: "100%", borderCollapse: "collapse", backgroundColor: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", marginBottom: "20px" };
const thStyle = { padding: "12px", backgroundColor: "#f8f9fa", borderBottom: "2px solid #ddd", textAlign: "left", fontWeight: "bold", fontSize: "14px", whiteSpace: "nowrap" };
const trStyle = { borderBottom: "1px solid #ddd" };
const tdStyle = { padding: "12px", fontSize: "14px", textAlign: "left", verticalAlign: "middle" };
const approveBtn = { backgroundColor: "#2ecc71", color: "#fff", padding: "6px 10px", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "14px", fontWeight: "bold" };
const pendingBtn = { backgroundColor: "#f1c40f", color: "#fff", padding: "6px 10px", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "14px", fontWeight: "bold" };
const rejectBtn = { backgroundColor: "#e74c3c", color: "#fff", padding: "6px 10px", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "14px", fontWeight: "bold" };
const backBtn = { backgroundColor: "#3498db", color: "#fff", padding: "12px 24px", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "16px", fontWeight: "bold" };