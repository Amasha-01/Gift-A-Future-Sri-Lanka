import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ViewChildProfile from './ViewChildProfile';
import Donation from './Donation';

function SupportAChild({ onTabChange, onSponsorClick, activeTab }) {
  const [selectedChild, setSelectedChild] = useState(null);
  const [donationChild, setDonationChild] = useState(null);
  const [children, setChildren] = useState([]);
  const [modalImage, setModalImage] = useState(null);

  useEffect(() => {
    fetchApprovedProfiles();
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  }, []);

  const fetchApprovedProfiles = async () => {
    try {
      console.log("Fetching fully approved profiles...");
      const response = await fetch("http://localhost:5003/api/profiles/approved");
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      console.log("Raw fetched profiles:", data);
      const approvedProfiles = data.filter(
        (profile) =>
          profile.adminStatus.toUpperCase() === "APPROVED" &&
          profile.govStatus.toUpperCase() === "APPROVED"
      );
      console.log("Filtered approved profiles:", approvedProfiles);
      setChildren(approvedProfiles);
    } catch (error) {
      console.error("Error fetching approved profiles:", error);
    }
  };

  if (selectedChild) {
    return (
      <>
        <Navbar onTabChange={onTabChange} onSponsorClick={onSponsorClick} activeTab={activeTab} />
        <ViewChildProfile
          child={selectedChild}
          onBack={() => setSelectedChild(null)}
        />
        <Footer />
      </>
    );
  }

  if (donationChild) {
    return (
      <>
        <Navbar onTabChange={onTabChange} onSponsorClick={onSponsorClick} activeTab={activeTab} />
        <Donation
          child={donationChild}
          onBack={() => setDonationChild(null)}
        />
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar onTabChange={onTabChange} onSponsorClick={onSponsorClick} activeTab={activeTab} />

      <div style={{ padding: '60px 20px', maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ marginBottom: '50px' }}>
          <img
            src={`${import.meta.env.BASE_URL}img/sponsor.JPG`}
            alt="Support A Child"
            style={{ width: '100%', borderRadius: '10px' }}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
          {children.map((child) => (
            <div
              key={child.id}
              style={{
                width: '300px',
                borderRadius: '12px',
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                padding: '20px',
                backgroundColor: '#fff',
                textAlign: 'center',
              }}
            >
              <img
                src={child.image ? `http://localhost:5003/uploads/${child.image}` : `${import.meta.env.BASE_URL}img/placeholder.jpg`}
                alt={child.name}
               style={{
                  width: '100%',
                  maxHeight: '300px', // Allow taller images
                  objectFit: 'contain', // Show full image without cropping
                  borderRadius: '8px',
                  marginBottom: '15px',
                }}
                onClick={() =>
                  setModalImage(
                    child.image
                      ? `http://localhost:5003/uploads/${child.image}`
                      : `${import.meta.env.BASE_URL}img/placeholder.jpg`
                  )
                }
                onError={(e) => {
                  console.error(`Failed to load image for ${child.name}: http://localhost:5003/uploads/${child.image}`);
                  e.target.src = `${import.meta.env.BASE_URL}img/placeholder.jpg`;
                }}
              />
              <p style={{ fontSize: '16px', margin: '10px 0', fontWeight: 'bold' }}>
                Name - {child.name}<br />
                Age - {child.age} years<br />
                Region - {child.region}
              </p>
              <button
                style={{
                  backgroundColor: '#f1c40f',
                  color: '#fff',
                  fontWeight: 'bold',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '10px 20px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  marginBottom: '10px',
                }}
                onClick={() => setDonationChild(child)}
              >
                Donate
              </button>
              <br />
              <button
                style={{
                  backgroundColor: '#3498db',
                  color: '#fff',
                  fontWeight: 'bold',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '10px 20px',
                  fontSize: '14px',
                  cursor: 'pointer',
                }}
                onClick={() => setSelectedChild(child)}
              >
                Click To View Profile
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Full Image Modal */}
      {modalImage && (
        <div
          onClick={() => setModalImage(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            cursor: 'zoom-out',
          }}
        >
          <img
            src={modalImage}
            alt="Full view"
            style={{
              maxWidth: '90%',
              maxHeight: '90%',
              borderRadius: '12px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
            }}
          />
        </div>
      )}

      <Footer />
    </>
  );
}

export default SupportAChild;
