import React, { useEffect } from "react";

// --- Styling Constants ---
const ACCENT_COLOR = "#00ffff"; 
const MAIN_BG = "#111217";     
const CARD_BG = "#1b1c21";     
const TEXT_GRAY = "#a0a0a0"; 

const qualifications = [
  {
    title: "Technical Qualifications",
    subtitle: [
      "Proficient in Python, Java, C++, PHP, JavaScript, HTML, CSS",
      "Experienced in Firebase, MySQL, SQLite",
      "Knowledgeable in AI/ML using YOLOv8 and TensorFlow Lite",
      "Able to build web and mobile apps using PHP and Flutter",
      "Strong understanding of OOP and software development"
    ],
    year: "2020 - Present"
  },
  {
    title: "Project-Based Qualifications",
    subtitle: [
      "Developed a Barangay Information System",
      "Created a Food Security Web/Mobile System",
      "Built an Herbal Plant Detection System using YOLO",
      "Developed systems with authentication, dashboards, and databases"
    ],
    year: "2021 - 2025"
  },
  {
    title: "Analytical & Professional Skills",
    subtitle: [
      "Strong problem-solving and debugging skills",
      "Designs algorithms, flowcharts, and UML diagrams",
      "Good communication and teamwork skills",
      "Time management and adaptability to new technologies"
    ],
    year: "Ongoing"
  }
];

const Qualifications = () => {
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
    padding: "5px 40px", // content closer to top
    backgroundColor: MAIN_BG,
    color: "#fff",
    fontFamily: "Poppins, sans-serif",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const contentWrapperStyle = {
    maxWidth: "1300px",
    width: "100%",
  };

  const headingStyle = {
    fontSize: "2.5rem",
    marginBottom: "20px", // smaller margin
    color: ACCENT_COLOR,
    textAlign: "center",
    fontWeight: "700",
    textShadow: `0 0 10px ${ACCENT_COLOR}20`,
  };

  const cardsContainerStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", // smaller width
    gap: "20px",
  };

  const cardStyle = {
    backgroundColor: CARD_BG,
    padding: "20px",      // smaller padding
    borderRadius: "15px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.5)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
    border: `1px solid ${CARD_BG}`,
    display: "flex",
    flexDirection: "column",
    minHeight: "250px",   // smaller box height
  };

  const cardHover = (e) => {
    e.currentTarget.style.transform = "translateY(-3px)";
    e.currentTarget.style.boxShadow = `0 10px 25px ${ACCENT_COLOR}20`;
    e.currentTarget.style.borderColor = ACCENT_COLOR;
  };

  const cardOut = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.5)";
    e.currentTarget.style.borderColor = CARD_BG;
  };

  const cardTitleStyle = {
    fontSize: "1.2rem", // smaller title
    color: ACCENT_COLOR,
    marginBottom: "10px",
    fontWeight: "600",
  };

  const cardSubtitleStyle = {
    fontSize: "0.95rem", // smaller text
    color: TEXT_GRAY,
    lineHeight: "1.5",
    marginBottom: "8px",
  };
  
  const ulStyle = { 
    paddingLeft: "20px", 
    marginBottom: "10px",
    flexGrow: 1,
    listStyleType: 'disc',
    color: ACCENT_COLOR,
  };

  const yearStyle = {
    fontSize: "0.8rem",
    color: "#888",
    marginTop: "auto",
  };

  return (
    <section id="qualifications" style={sectionStyle}>
      <div style={contentWrapperStyle}>
        <h2 style={headingStyle}>Qualifications</h2>

        <div style={cardsContainerStyle}>
          {qualifications.map((q, index) => (
            <div
              key={index}
              style={cardStyle}
              onMouseOver={cardHover}
              onMouseOut={cardOut}
            >
              <h3 style={cardTitleStyle}>{q.title}</h3>

              <ul style={ulStyle}>
                {q.subtitle.map((item, i) => (
                  <li key={i} style={cardSubtitleStyle}>
                    {item}
                  </li>
                ))}
              </ul>

              <span style={yearStyle}>{q.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const App = () => {
  useEffect(() => {
    document.body.style.backgroundColor = MAIN_BG;
  }, []);
  
  return <Qualifications />;
}

export default App;
