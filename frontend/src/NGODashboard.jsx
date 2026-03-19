import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AddChildProfileForm from "./Add ChildProfileForm";
import ViewPostedProfiles from "./ViewPostedProfiles";

export default function NGODashboard({ user, onTabChange, onSponsorClick, activeTab, onSignOut }) {
  const [totalPosts, setTotalPosts] = useState(0);
  const [showAddChildForm, setShowAddChildForm] = useState(false);
  const [showViewProfiles, setShowViewProfiles] = useState(false);
  const [error, setError] = useState(null);
  const storedUsername = localStorage.getItem("username") || "NGO User";

  useEffect(() => {
    console.log("NGODashboard mounted", { user, storedUsername, activeTab });
    const fetchDashboardData = async () => {
      try {
        const postsResponse = await fetch(`http://localhost:5003/api/dashboard/total-posts?ngoId=${encodeURIComponent(storedUsername)}`);
        if (!postsResponse.ok) {
          throw new Error(`Failed to fetch posts: ${postsResponse.status}`);
        }
        const postsData = await postsResponse.json();
        console.log("Total posts:", postsData);
        setTotalPosts(postsData);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError("Failed to load dashboard data. Please try again.");
      }
    };

    fetchDashboardData();
  }, [storedUsername]);

  if (error) {
    return (
      <>
        <Navbar onTabChange={onTabChange} onSponsorClick={onSponsorClick} activeTab={activeTab} />
        <div style={{ padding: "40px", textAlign: "center", color: "red" }}>
          <p>{error}</p>
          <button
            style={blueBtn}
            onClick={() => {
              setError(null);
              fetchDashboardData();
            }}
          >
            Retry
          </button>
        </div>
        <Footer />
      </>
    );
  }

  if (showAddChildForm) {
    return (
      <>
        <Navbar
          onTabChange={(tab) => {
            setShowAddChildForm(false);
            setShowViewProfiles(false);
            onTabChange(tab);
          }}
          onSponsorClick={onSponsorClick}
          activeTab={activeTab}
        />
        <div style={{ padding: "40px" }}>
          <AddChildProfileForm onBack={() => setShowAddChildForm(false)} user={{ ...user, ngoId: storedUsername }} />
        </div>
        <Footer />
      </>
    );
  }

  if (showViewProfiles) {
    return (
      <>
        <Navbar
          onTabChange={(tab) => {
            setShowAddChildForm(false);
            setShowViewProfiles(false);
            onTabChange(tab);
          }}
          onSponsorClick={onSponsorClick}
          activeTab={activeTab}
        />
        <div style={{ padding: "40px" }}>
          <ViewPostedProfiles onBack={() => setShowViewProfiles(false)} user={{ ...user, ngoId: storedUsername }} />
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar
        onTabChange={(tab) => {
          setShowAddChildForm(false);
          setShowViewProfiles(false);
          onTabChange(tab);
        }}
        onSponsorClick={onSponsorClick}
        activeTab={activeTab}
      />
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "20px" }}>
          Welcome, {storedUsername}! 👋
        </h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "100px", marginBottom: "30px" }}>
          <div>
            <h3>Total Number Of Posts Of The NGO</h3>
            <h1 style={{ fontSize: "48px", fontWeight: "bold" }}>{totalPosts}</h1>
          </div>
          <div>
            <h3>Total Donations For Them</h3>
            <h1 style={{ fontSize: "48px", fontWeight: "bold" }}>78k</h1>
          </div>
        </div>
        <div style={{ marginTop: "30px" }}>
          <button style={yellowBtn} onClick={() => setShowAddChildForm(true)}>
            Add New Child Profile
          </button>
          <button style={blueBtn} onClick={() => setShowViewProfiles(true)}>
            View Posted Profiles
          </button>
          <button onClick={onSignOut} style={signOutBtn}>
            Sign Out
          </button>
        </div>
      </div>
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
