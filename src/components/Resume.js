import React, { useEffect } from "react";

// --- Styling Constants ---
const ACCENT_COLOR = "#00ffff";
const MAIN_BG = "#111217";
const CARD_BG = "#1b1c21";

const Resume = () => {
  // Inject Poppins font once
  useEffect(() => {
    const existingLink = document.querySelector("link[href*='Poppins']");
    if (!existingLink) {
      const poppins = document.createElement("link");
      poppins.href =
        "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap";
      poppins.rel = "stylesheet";
      document.head.appendChild(poppins);
    }
  }, []);

  // --- Styles ---
  const sectionStyle = {
    padding: "40px 30px", // Reduced padding
    backgroundColor: MAIN_BG,
    color: "#fff",
    fontFamily: "Poppins, sans-serif",
    minHeight: "80vh", // Slightly shorter section
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  };

  const contentWrapperStyle = {
    maxWidth: "900px",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const headingStyle = {
    fontSize: "2rem", // Slightly smaller heading
    marginBottom: "20px",
    color: ACCENT_COLOR,
    fontWeight: 700,
    textShadow: `0 0 8px ${ACCENT_COLOR}20`,
    textAlign: "center",
  };

  const resumeCardStyle = {
    width: "100%",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 6px 20px rgba(0,0,0,0.5)",
    border: `1px solid ${CARD_BG}`,
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };

  const resumeImageStyle = {
    width: "100%",
    height: "auto",
    display: "block",
  };

  return (
    <section id="resume" style={sectionStyle}>
      <div style={contentWrapperStyle}>
        <h2 style={headingStyle}>Resume</h2>

        <div
          style={resumeCardStyle}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "scale(1.02)";
            e.currentTarget.style.boxShadow = `0 10px 25px ${ACCENT_COLOR}20`;
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.5)";
          }}
        >
          <img
            src="/jims2.png" // Adjust path if needed
            alt="Resume"
            style={resumeImageStyle}
          />
        </div>
      </div>
    </section>
  );
};

// --- Main App ---
const App = () => {
  useEffect(() => {
    document.body.style.backgroundColor = MAIN_BG;
  }, []);

  return <Resume />;
};

export default App;
