import React, { useEffect } from "react";

// --- Styling Constants ---
const ACCENT_COLOR = "#00ffff"; 
const MAIN_BG = "#111217";     
const TEXT_GRAY = "#a0a0a0"; // Standard gray text

const About = () => {
  // Inject Poppins font (Optimized to run only once)
  useEffect(() => {
    const existingLink = document.querySelector("link[href*='Poppins']");
    if (!existingLink) {
      const poppins = document.createElement("link");
      poppins.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap";
      poppins.rel = "stylesheet";
      document.head.appendChild(poppins);
    }
  }, []); // Empty array ensures this runs only once on mount

  const sectionStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "100px 10%",
    minHeight: "60vh",
    backgroundColor: MAIN_BG, // UPDATED: Ginamit ang main dark background
    color: "#fff",
    fontFamily: "Poppins, sans-serif",
    textAlign: "center"
  };

  const headingStyle = {
    fontSize: "2.5rem",
    marginBottom: "30px",
    color: ACCENT_COLOR, // UPDATED: Ginamit ang cyan accent
    fontWeight: 700,
    textShadow: `0 0 10px ${ACCENT_COLOR}20`, // Added glow
  };

  const paragraphStyle = {
    fontSize: "1.2rem",
    lineHeight: "1.8",
    color: TEXT_GRAY, // UPDATED: Ginamit ang standard light gray
    maxWidth: "800px"
  };

  const strongStyle = {
    color: ACCENT_COLOR, // UPDATED: Ginamit ang cyan accent
    fontWeight: "600", // Ensured it's bold
  };

  return (
    <section id="about" style={sectionStyle}>
      <h2 style={headingStyle}>About Me</h2>
      <p style={paragraphStyle}>
        I am a passionate <strong style={strongStyle}>BS Computer Science Student</strong> with experience in <strong style={strongStyle}>Web & Mobile Development, AI/ML, and Database Management</strong>.
        I enjoy building projects that solve real-world problems, improve user experiences, and leverage modern technologies.
        My goal is to continuously learn and grow as a developer while contributing to meaningful projects.
      </p>
    </section>
  );
};

// Ginawang 'App' ang default export para gumana sa editor
const App = () => {
  useEffect(() => {
    document.body.style.backgroundColor = MAIN_BG;
  }, []);
  
  return (
    <About />
  );
}

export default App;