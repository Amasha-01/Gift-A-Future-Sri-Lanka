import React, { useState, useEffect } from 'react';
import Donation from './Donation';

export default function ViewChildProfile({ child, onBack }) {
  const [showDonation, setShowDonation] = useState(false);

  useEffect(() => {
    console.log("Child data:", child);
    window.scrollTo(0, 0);
  }, [child]);

  if (showDonation) {
    return <Donation child={child} onBack={onBack} />;
  }

  const imageUrl = child?.image
    ? `http://localhost:5003/uploads/${child.image}`
    : 'https://via.placeholder.com/350x350';

  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        maxWidth: '900px',
        margin: '0 auto',
        padding: '20px'
      }}
    >
      {/* Top section: Image left, Info right */}
      <div
        style={{
          display: 'flex',
          gap: '20px',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          marginBottom: '20px'
        }}
      >
        {/* Child Image */}
        <div style={{ flex: '1 1 300px', textAlign: 'center' }}>
          <img
            src={imageUrl}
            alt={child?.name || 'Child'}
            style={{
              width: '100%',
              maxWidth: '350px',
              borderRadius: '10px',
              objectFit: 'cover'
            }}
            onError={(e) => {
              console.error(`Failed to load image for ${child?.name || 'unknown'}: ${imageUrl}`);
              e.target.src = 'https://via.placeholder.com/350x350';
            }}
            onLoad={() => console.log(`Image loaded for ${child?.name || 'unknown'}: ${imageUrl}`)}
          />
        </div>

        {/* Basic Info */}
        <div style={{ flex: '1 1 300px', fontSize: '16px', lineHeight: '1.6' }}>
          <p><strong>Name:</strong> {child?.name || 'N/A'}</p>
          <p><strong>Age:</strong> {child?.age || 'N/A'}</p>
          <p><strong>Gender:</strong> {child?.gender || 'N/A'}</p>
          <p><strong>Location:</strong> {child?.region || 'N/A'}</p>
        </div>
      </div>

      {/* Story Section */}
      <div
        style={{
          backgroundColor: '#3498db',
          color: '#fff',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px'
        }}
      >
        <h3 style={{ textDecoration: 'underline', cursor: 'default' }}>
          {child?.storyTitle || 'Child’s Story'}
        </h3>
        <p style={{ whiteSpace: 'pre-line' }}>
          {child?.fullStory || 'No story available.'}
        </p>
      </div>

      {/* Buttons */}
      <div style={{ textAlign: 'center' }}>
        <button
          style={{
            backgroundColor: '#f1c40f',
            color: '#fff',
            padding: '12px 24px',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '18px',
            fontWeight: 'bold',
            marginBottom: '15px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
            transition: 'background-color 0.3s'
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#e0b309')}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#f1c40f')}
          onClick={() => setShowDonation(true)}
        >
          Donate Now
        </button>

        <br />

        <button
          style={{
            backgroundColor: '#ccc',
            padding: '10px 20px',
            borderRadius: '6px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold'
          }}
          onClick={onBack}
        >
          ← Back
        </button>
      </div>
    </div>
  );
}