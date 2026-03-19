import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ManageNGO from "./ManageNGO";
import ManagePosts from "./ManagePosts";
import toast from "react-hot-toast";

export default function AdminDashboard({ user, onTabChange, onSponsorClick, activeTab, onSignOut }) {
  const [currentView, setCurrentView] = useState("dashboard");
  const [totalNGOs, setTotalNGOs] = useState(0);
  const [totalApprovedNGOs, setTotalApprovedNGOs] = useState(0);
  const [totalDonations, setTotalDonations] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch total NGOs
        console.log("Fetching total NGOs...");
        const totalResponse = await fetch("http://localhost:5001/api/users/total", {
          headers: { Authorization: "Basic " + btoa("admin:admin123") },
        });
        if (!totalResponse.ok) {
          const text = await totalResponse.text();
          throw new Error(`HTTP ${totalResponse.status}: ${text}`);
        }
        const totalData = await totalResponse.json();
        console.log("Total NGOs:", totalData);
        setTotalNGOs(totalData.totalNGOs);

        // Fetch total approved NGOs
        console.log("Fetching total approved NGOs...");
        const approvedResponse = await fetch("http://localhost:5001/api/users/total-approved", {
          headers: { Authorization: "Basic " + btoa("admin:admin123") },
        });
        if (!approvedResponse.ok) {
          const text = await approvedResponse.text();
          throw new Error(`HTTP ${approvedResponse.status}: ${text}`);
        }
        const approvedData = await approvedResponse.json();
        console.log("Total approved NGOs:", approvedData);
        setTotalApprovedNGOs(approvedData.totalApprovedNGOs);

        // Fetch total donations
        console.log("Fetching total donations...");
        const donationsResponse = await fetch("http://localhost:5003/api/dashboard/total-donations-all");
        if (!donationsResponse.ok) {
          const text = await donationsResponse.text();
          throw new Error(`HTTP ${donationsResponse.status}: ${text}`);
        }
        const donationsData = await donationsResponse.json();
        console.log("Total donations:", donationsData);
        setTotalDonations(donationsData);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setError(`Failed to fetch dashboard data: ${error.message}`);
        toast.error(`Failed to fetch dashboard data: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  // Function to switch views
  const handleViewChange = (view) => {
    setCurrentView(view);
  };

  return (
    <>
      <Navbar onTabChange={onTabChange} onSponsorClick={onSponsorClick} activeTab={activeTab} />

      {/* View Switcher */}
      {currentView === "dashboard" && (
        <div style={{ padding: "40px", textAlign: "center" }}>
          <h1 style={{ fontSize: "40px", fontWeight: "bold", marginBottom: "30px" }}>
            Welcome to Admin Dashboard
          </h1>

          {loading && <p style={{ fontSize: "18px", color: "#555" }}>Loading dashboard data...</p>}
          {error && <p style={{ fontSize: "18px", color: "red" }}>{error}</p>}

          {!loading && !error && (
            <div style={{ display: "flex", justifyContent: "center", gap: "100px", marginBottom: "40px" }}>
              <div>
                <h3>Total Registered NGOs</h3>
                <h1 style={{ fontSize: "48px", fontWeight: "bold" }}>
                  {totalNGOs} {totalApprovedNGOs > 0 && <span style={{ fontSize: "24px" }}>({totalApprovedNGOs} Approved)</span>}
                </h1>
              </div>
              <div>
                <h3>Total Donations</h3>
                <h1 style={{ fontSize: "48px", fontWeight: "bold" }}>
                  {Math.floor(totalDonations / 1000)}k
                </h1>
              </div>
            </div>
          )}

          <div style={{ marginTop: "30px" }}>
            <button style={yellowBtn} onClick={() => handleViewChange("manageNGO")}>
              View And Approve NGO Accounts
            </button>
            <button style={blueBtn} onClick={() => handleViewChange("managePosts")}>
              View And Approve NGO Posts
            </button>
            <button onClick={onSignOut} style={signOutBtn}>
              Sign Out
            </button>
          </div>
        </div>
      )}

      {currentView === "manageNGO" && <ManageNGO onBack={() => handleViewChange("dashboard")} />}
      {currentView === "managePosts" && <ManagePosts onBack={() => handleViewChange("dashboard")} />}

      <Footer />
    </>
  );
}

const yellowBtn = {
  backgroundColor: "#f1c40f",
  color: "#fff",
  padding: "14px 28px",
  fontSize: "18px",
  fontWeight: "bold",
  border: "none",
  borderRadius: "6px",
  margin: "10px",
  cursor: "pointer",
};

const blueBtn = {
  backgroundColor: "#3498db",
  color: "#fff",
  padding: "14px 28px",
  fontSize: "18px",
  fontWeight: "bold",
  border: "none",
  borderRadius: "6px",
  margin: "10px",
  cursor: "pointer",
};

const signOutBtn = {
  backgroundColor: "#e74c3c",
  color: "#fff",
  padding: "14px 28px",
  fontSize: "18px",
  fontWeight: "bold",
  border: "none",
  borderRadius: "6px",
  margin: "10px",
  cursor: "pointer",
};