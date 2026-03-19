import React from 'react';

function Footer() {
  return (
    <div style={{
      width: '100%',
      backgroundColor: '#e9f1f4',
      padding: '20px 0', // reduced from 30px to 20px
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ textAlign: 'center', maxWidth: '1000px', margin: '0 auto' }}>
        {/* Follow Us */}
        <h2 style={{
          fontWeight: '700',
          fontSize: '22px', // slightly smaller
          marginBottom: '15px', // reduced
          letterSpacing: '1px',
          color: '#2c3e50'
        }}>
          Follow Us
        </h2>

        <div style={{ marginBottom: '20px' }}> {/* reduced */}
          <a
            href="https://www.instagram.com/amshixx__?utm_source=ig_web_button_share_sheet&igsh=ZXVvcTViMnAzazA3"
            target="_blank"
            rel="noopener noreferrer"
            style={{ margin: '0 15px' }}
          >
            <img
              src="https://img.icons8.com/color/64/instagram-new.png"
              alt="Instagram"
            />
          </a>

          <a
            href="https://www.facebook.com/share/1CCxVG5KHW/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ margin: '0 15px' }}
          >
            <img
              src="https://img.icons8.com/color/64/facebook-new.png"
              alt="Facebook"
            />
          </a>

          <a href="#" style={{ margin: '0 15px' }}>
            <img src="https://img.icons8.com/color/64/youtube-play.png" alt="YouTube" />
          </a>
        </div>

        {/* Contact */}
        <h2 style={{
          fontWeight: '600',
          fontSize: '18px', // smaller
          marginBottom: '6px', // reduced
          letterSpacing: '0.5px',
          color: '#34495e'
        }}>
          Contact Us
        </h2>
        <p style={{
          fontSize: '14px', // slightly smaller
          lineHeight: '1.6', // reduced
          fontWeight: '400',
          color: '#2c3e50',
          margin: '0 auto',
          maxWidth: '500px'
        }}>
          info@giftafuturesrilanka.org <br />
          Gift a Future Sri Lanka, Galle Road, Colombo 03 <br />
          077 276 4664
        </p>

        {/* Copyright */}
        <p style={{
          fontSize: '12px', // smaller
          marginTop: '15px', // reduced
          color: '#7f8c8d',
          letterSpacing: '0.5px'
        }}>
          &copy; 2025 Gift a Future Sri Lanka. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default Footer;
