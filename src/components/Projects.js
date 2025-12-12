import React, { useEffect } from "react";

// --- Projects Data ---
const projects = [
  {
    name: "Portfolio Website",
    description: "A personal portfolio website built with React and CSS."
  },
  {
    name: "Barangay Information System",
    description: "A web-based application designed to efficiently manage and organize community data. It streamlines processes such as resident registration, record keeping, and barangay services, providing accurate and up-to-date information for local governance and decision-making."
  },
  {
    name: "Food Security App",
    description: "A web application that connects users in real-time to share information, resources, and updates about food availability. Built with React and Socket.io, it enables instant communication and collaboration to promote food security within communities."
  },
  {
    name: "Fish Detection",
    description: "An AI-powered application designed to identify and classify fish species in real-time. Developed using YOLOv8, Python, Google Colab, and Roboflow, it leverages deep learning for accurate detection, helping in fisheries management and marine monitoring."
  }
];

// --- Custom SVG Icon for Projects ---
const ProjectIcon = ({ color, size = 36 }) => (
  <svg fill="none" viewBox="0 0 24 24" stroke={color} height={size} width={size}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L12 19.25L14.25 17M12 4V19.25M17 10.25H7C5.89543 10.25 5 11.1454 5 12.25V18.25C5 19.3546 5.89543 20.25 7 20.25H17C18.1046 20.25 19 19.3546 19 18.25V12.25C19 11.1454 18.1046 10.25 17 10.25Z" />
  </svg>
);

// --- Shared Styling Constants ---
const ACCENT_COLOR = "#00ffff"; 
const MAIN_BG = "#111217";     
const CARD_BG = "#1b1c21";     

const Projects = () => {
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

  const sectionStyle = {
    padding: "10px 40px", // push content higher
    backgroundColor: MAIN_BG,
    color: "#fff",
    fontFamily: "Poppins, sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    minHeight: "100vh",
  };

  const headingStyle = {
    fontSize: "2.5rem",
    marginBottom: "20px",
    color: ACCENT_COLOR,
    fontWeight: 700,
    textAlign: "center",
    textShadow: `0 0 10px ${ACCENT_COLOR}20`,
  };

  const cardsContainerStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", // smaller cards
    gap: "20px",
    maxWidth: "1200px",
    width: "100%",
  };

  const cardStyle = {
    backgroundColor: CARD_BG,
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.5)",
    border: `1px solid #333333`,
    transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
    cursor: "pointer",
    minHeight: "200px", // smaller height
    display: "flex",
    flexDirection: "column",
  };

  const cardHover = (e) => {
    e.currentTarget.style.transform = "translateY(-3px)";
    e.currentTarget.style.boxShadow = `0 10px 25px ${ACCENT_COLOR}30`;
    e.currentTarget.style.borderColor = ACCENT_COLOR;
  };

  const cardOut = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.5)";
    e.currentTarget.style.borderColor = "#333333";
  };

  const cardTitleStyle = {
    fontSize: "1.1rem",
    color: "#ffffff",
    marginBottom: "8px",
    fontWeight: 600,
  };

  const cardDescStyle = {
    fontSize: "0.85rem",
    color: "#a0a0a0",
    lineHeight: "1.4",
    flexGrow: 1,
    marginTop: "5px",
  };

  return (
    <section id="projects" style={sectionStyle}>
      <h2 style={headingStyle}>My Projects</h2>
      <div style={cardsContainerStyle}>
        {projects.map((project, index) => (
          <div
            key={index}
            style={cardStyle}
            onMouseOver={cardHover}
            onMouseOut={cardOut}
          >
            <div style={{ marginBottom: "10px" }}>
              <ProjectIcon color={ACCENT_COLOR} size={28} />
            </div>
            <h3 style={cardTitleStyle}>{project.name}</h3>
            <p style={cardDescStyle}>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const App = () => {
  useEffect(() => {
    document.body.style.backgroundColor = MAIN_BG;
  }, []);

  return <Projects />;
};

export default App;
