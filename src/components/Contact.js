import React, { useState, useEffect } from "react";

// --- Custom Inline SVG Icons ---
const FacebookIcon = ({ color, size = 20 }) => (
  <svg fill={color} height={size} viewBox="0 0 24 24" width={size}>
    <path d="M14 11h-2v-3c0-.552.447-1 1-1h.5c.276 0 .5-.224.5-.5s-.224-.5-.5-.5h-2c-1.654 0-3 1.346-3 3v3h-2c-.553 0-1 .447-1 1s.447 1 1 1h2v7c0 .553.447 1 1 1s1-.447 1-1v-7h2c.553 0 1-.447 1-1s-.447-1-1-1zM22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10z"/>
  </svg>
);
const EnvelopeIcon = ({ color, size = 20 }) => (
  <svg fill={color} height={size} viewBox="0 0 24 24" width={size}>
    <path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"/>
  </svg>
);
const TiktokIcon = ({ color, size = 20 }) => (
  <svg fill={color} height={size} viewBox="0 0 24 24" width={size}>
    <path d="M12.3 2.5a.7.7 0 0 0-.7.7v10.5h-.1c-1.6 0-2.8 1.3-2.8 2.8 0 1.6 1.3 2.8 2.8 2.8 1.6 0 2.8-1.3 2.8-2.8v-7c0-.2.2-.4.4-.4h2.5c.2 0 .4-.2.4-.4v-2c0-.2-.2-.4-.4-.4h-2.5v-1c0-.4.3-.7.7-.7h1.5c.2 0 .4-.2.4-.4v-2c0-.2-.2-.4-.4-.4h-1.5z"/>
  </svg>
);
const PhoneIcon = ({ color, size = 20 }) => (
  <svg fill={color} height={size} viewBox="0 0 24 24" width={size}>
    <path d="M20 15.5c-1.2 0-2.4-.2-3.6-.6-.3-.1-.6 0-.8.2l-2.1 2.1c-3.7-2-6.6-4.9-8.6-8.6l2.1-2.1c.2-.2.3-.5.2-.8-.4-1.1-.6-2.3-.6-3.5 0-.6-.5-1-1-1H4c-.6 0-1 .5-1 1C3 14.6 9.4 21 17.5 21c.6 0 1-.5 1-1v-3.5c0-.5-.5-1-1-1z"/>
  </svg>
);

const App = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submissionMessage, setSubmissionMessage] = useState(null);

  useEffect(() => {
    const existingLink = document.querySelector("link[href*='Poppins']");
    if (!existingLink) {
      const poppins = document.createElement("link");
      poppins.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap";
      poppins.rel = "stylesheet";
      document.head.appendChild(poppins);
    }
    document.body.style.backgroundColor = "#111217";
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmissionMessage(`Thank you, ${formData.name}! Your message has been sent.`);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmissionMessage(null), 4000);
  };

  const ACCENT_COLOR = "#00ffff";
  const MAIN_BG = "#111217";
  const CARD_BG = "#1b1c21";

  const sectionStyle = {
    padding: "10px 40px",
    backgroundColor: MAIN_BG,
    fontFamily: "Poppins, sans-serif",
    color: "#fff",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };
  const headingStyle = {
    fontSize: "2.5rem",
    marginBottom: "20px",
    color: ACCENT_COLOR,
    fontWeight: 700,
    textAlign: "center",
    textShadow: `0 0 10px ${ACCENT_COLOR}20`,
  };
  const containerStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    maxWidth: "1000px",
    width: "100%",
  };

  const boxBase = {
    backgroundColor: CARD_BG,
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.5)",
    transition: "transform 0.3s ease",
  };

  const socialBoxStyle = { ...boxBase };
  const formBoxStyle = { ...boxBase };

  const socialItemStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: `1px solid #333`,
  };
  const socialContentStyle = { display: "flex", alignItems: "center", gap: "10px", color: "#fff", flex: 1, fontSize: "0.9rem" };
  const linkStyle = { color: ACCENT_COLOR, textDecoration: "none", fontSize: "0.85rem", fontWeight: 500 };

  const formStyle = { display: "flex", flexDirection: "column", gap: "12px" };
  const inputStyle = {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #333",
    backgroundColor: MAIN_BG,
    color: "#fff",
    fontSize: "0.95rem",
    outline: "none",
    fontFamily: "Poppins, sans-serif",
  };

  const buttonStyle = {
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: ACCENT_COLOR,
    color: CARD_BG,
    fontWeight: 600,
    fontSize: "1rem",
    cursor: "pointer",
    marginTop: "5px",
    transition: "all 0.3s ease",
  };

  return (
    <section id="contact" style={sectionStyle}>
      <h2 style={headingStyle}>Get In Touch</h2>
      {submissionMessage && (
        <div style={{ backgroundColor: ACCENT_COLOR, color: CARD_BG, padding: "10px 20px", borderRadius: "8px", marginBottom: "15px" }}>
          {submissionMessage}
        </div>
      )}

      <div style={containerStyle}>
        {/* Social Box */}
        <div style={socialBoxStyle}>
          <h3 style={{ color: ACCENT_COLOR, marginBottom: "15px", fontSize: "1.2rem", fontWeight: 600 }}>Contact Info</h3>

          <div style={socialItemStyle}>
            <div style={socialContentStyle}><FacebookIcon color="#1877F2" /> <span>Jims Michael C. Manguiran</span></div>
            <a href="https://www.facebook.com/jims.manguiran.3" target="_blank" rel="noopener noreferrer" style={linkStyle}>Visit</a>
          </div>
          <div style={socialItemStyle}>
            <div style={socialContentStyle}><EnvelopeIcon color="#D44638" /> <span>jimsmichaelmanguiran6@gmail.com</span></div>
            <a href="mailto:jimsmichaelmanguiran6@gmail.com" style={linkStyle}>Send</a>
          </div>
          <div style={socialItemStyle}>
            <div style={socialContentStyle}><PhoneIcon color={ACCENT_COLOR} /> <span>+63 912 345 6789</span></div>
            <a href="tel:+639123456789" style={linkStyle}>Call</a>
          </div>
          <div style={{ ...socialItemStyle, borderBottom: "none" }}>
            <div style={socialContentStyle}><TiktokIcon color="#fff" /> <span>@yourtiktokdev</span></div>
            <a href="https://www.tiktok.com/@yourtiktokdev" target="_blank" rel="noopener noreferrer" style={linkStyle}>View</a>
          </div>
        </div>

        {/* Form Box */}
        <div style={formBoxStyle}>
          <h3 style={{ color: ACCENT_COLOR, marginBottom: "15px", fontSize: "1.2rem", fontWeight: 600 }}>Send Me a Message</h3>
          <form onSubmit={handleSubmit} style={formStyle}>
            <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required style={inputStyle} />
            <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required style={inputStyle} />
            <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} required rows="4" style={inputStyle}></textarea>
            <button type="submit" style={buttonStyle}>Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default App;
