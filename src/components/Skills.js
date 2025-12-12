import React, { useEffect } from "react";

// --- Styling Constants ---
const ACCENT_COLOR = "#00ffff"; 
const MAIN_BG = "#111217";     
const CARD_BG = "#1b1c21";     

// --- Custom Inline SVG Icons (Pang-palit sa react-icons/si) ---
const SiPython = ({ color = 'currentColor' }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill={color}>
    <path d="M12 .01C5.38.01 0 5.39 0 12c0 6.61 5.38 11.99 12 11.99s12-5.38 12-11.99S18.62.01 12 .01zm5.2 3.61c.45 0 .81.36.81.81v2.96H15.05v-2.1c0-.45-.36-.81-.81-.81h-4.48c-.45 0-.81.36-.81.81v7.35h-2.96c-.45 0-.81.36-.81.81v4.48c0 .45.36.81.81.81h7.35v-2.96h2.1c.45 0 .81-.36.81-.81v-4.48c0-.45-.36-.81-.81-.81H15.05V6.58h2.14v-2.1c0-.45-.36-.81-.81-.81zM8.96 4.42h2.14v2.16H8.96zm2.14 15.16H8.96v-2.14h2.14zm6.1-6.1h-2.14v2.14h-2.1v-2.14H8.96V8.95h2.14v2.1h2.1V8.95h2.14z"/>
  </svg>
);
const SiJavascript = ({ color = 'currentColor' }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill={color}>
    <path d="M0 0h24v24H0V0zm21.55 2.8H2.45A2.4 2.4 0 0 0 0 5.15v13.7A2.4 2.4 0 0 0 2.45 21.2h19.1A2.4 2.4 0 0 0 24 18.85V5.15A2.4 2.4 0 0 0 21.55 2.8zM16.1 16.9c-.3.5-.7.8-1.3.8-.6 0-1.1-.3-1.4-.8l-.7-1.3c-.3-.5-.7-.8-1.3-.8-.6 0-1.1.3-1.4.8l-.7 1.3c-.3.5-.7.8-1.3.8-.6 0-1.1-.3-1.4-.8-.3-.5-.5-1.1-.5-1.8 0-1.2.6-2.1 1.8-2.1.6 0 1.1.3 1.4.8l.7 1.3c.3.5.7.8 1.3.8.6 0 1.1-.3 1.4-.8l.7-1.3c.3-.5.7-.8 1.3-.8.6 0 1.1.3 1.4.8 1.2 0 1.8.9 1.8 2.1 0 .7-.2 1.3-.5 1.8zm3.2-2.1c0 .7-.1 1.3-.5 1.8-.3.5-.7.8-1.3.8-.6 0-1.1-.3-1.4-.8l-.7-1.3c-.3-.5-.7-.8-1.3-.8-.6 0-1.1.3-1.4.8l-.7 1.3c-.3.5-.7.8-1.3.8-.6 0-1.1-.3-1.4-.8-.3-.5-.5-1.1-.5-1.8 0-1.2.6-2.1 1.8-2.1.6 0 1.1.3 1.4.8l.7 1.3c.3.5.7.8 1.3.8.6 0 1.1-.3 1.4-.8l.7-1.3c.3-.5.7-.8 1.3-.8.6 0 1.1.3 1.4.8 1.2 0 1.8.9 1.8 2.1z"/>
  </svg>
);
const SiPhp = ({ color = 'currentColor' }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill={color}>
    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zM9.605 15.31c-.482.266-1.05.418-1.637.418-1.36 0-2.463-1.026-2.463-2.392 0-1.373 1.103-2.392 2.463-2.392.587 0 1.155.152 1.637.418.532.293.856.812.856 1.41 0 .598-.324 1.117-.856 1.41v.128zm6.447.128h-1.46V10.89h1.332c1.374 0 2.21.785 2.21 1.956.007 1.164-.81 1.956-2.082 1.956zm-7.303-3.64c-.456 0-.81.33-.81.785 0 .455.354.785.81.785.456 0 .81-.33.81-.785 0-.455-.354-.785-.81-.785zm7.303 2.185c.613 0 .998-.33.998-.826 0-.503-.385-.826-.998-.826h-.478v1.652h.478zM17.82 8.674c-.482.266-1.05.418-1.637.418-1.36 0-2.463-1.026-2.463-2.392S14.823 4.308 16.183 4.308c.587 0 1.155.152 1.637.418.532.293.856.812.856 1.41 0 .598-.324 1.117-.856 1.41v.128zm-1.637-2.908c-.456 0-.81.33-.81.785 0 .455.354.785.81.785.456 0 .81-.33.81-.785 0-.455-.354-.785-.81-.785z"/>
  </svg>
);
const SiMysql = ({ color = 'currentColor' }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill={color}>
    <path d="M12.35 13.064c.324-.319.462-.738.462-1.258 0-.52-.138-.939-.462-1.257-.325-.32-.738-.479-1.241-.479h-2.12v5.987h2.12c.503 0 .916-.16 1.241-.478v.001zm-.965 2.148c-.624.615-1.415.923-2.37.923H6.5V7.863h2.515c.955 0 1.747.308 2.37.923.625.614.938 1.4 1.22 2.352.02.052.091.29.136.525.045.234.068.423.068.566 0 .144-.023.333-.068.566-.045.235-.116.473-.136.525-.282.952-.595 1.738-1.22 2.351v.001zM17.5 13.882v-3.765l-1.898 3.765H15.5v2.105h.136V13.882h.137v2.105h.136v-2.105h.955l1.9-3.765v3.765H19v2.105h.136V13.882h.137v2.105h.136v-2.105h.955l-1.898 3.765h.136v-3.765z"/>
  </svg>
);
const SiReact = ({ color = 'currentColor' }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill={color}>
    <path d="M12 4.085c4.15 0 7.82 1.838 10.375 5.064l-1.78 1.03C18.52 7.22 15.51 5.72 12 5.72s-6.52 1.5-8.596 4.458L1.624 9.148C4.18 5.922 7.85 4.085 12 4.085zM12 19.915c-4.15 0-7.82-1.838-10.375-5.064l1.78-1.03C5.48 16.78 8.49 18.28 12 18.28s6.52-1.5 8.596-4.458l1.78 1.03C19.82 18.078 16.15 19.915 12 19.915zM21.28 7.39a.7.7 0 0 0-.6-.35c-.2 0-.4.1-.5.25l-2.73 4.73c-.1.1-.1.3 0 .4l2.73 4.73c.1.1.3.2.5.2s.4-.1.5-.2l1.37-2.37c.1-.1.1-.3 0-.4l-1.37-2.37c.1-.2.1-.4 0-.5l1.37-2.37c.1-.1.1-.3 0-.4L21.28 7.39zm-18.56 0a.7.7 0 0 0-.6.35c-.1.2-.1.4 0 .5L3.49 10.6l-1.37 2.37c-.1.1-.1.3 0 .4l1.37 2.37c-.1.1-.1.3 0 .4L2.12 18.5l1.37 2.37c.1.1.3.2.5.2s.4-.1.5-.2l2.73-4.73c.1-.1.1-.3 0-.4L4.49 11l2.73-4.73c.1-.1.1-.3 0-.4L4.49 3.5 3.12 1.12zM12 9.42a2.58 2.58 0 1 0 0 5.16 2.58 2.58 0 0 0 0-5.16z"/>
  </svg>
);
const SiFlutter = ({ color = 'currentColor' }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill={color}>
    <path d="m14.31 16.42 5.5-5.5-5.5-5.5-5.5 5.5zm-5.5 5.5 5.5 5.5 10.5-10.5-5.5-5.5zm5.5-5.5 5.5-5.5h-11z"/>
  </svg>
);
const SiFirebase = ({ color = 'currentColor' }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill={color}>
    <path d="M4.23 18.067 12 1L9.85 5.75l-7.53 1.96 5.4 5.26-1.28 7.5L4.23 18.067zM19.77.933 12 23l2.15-4.25 7.53-1.96-5.4-5.26 1.28-7.5L19.77.933zM5.9 10.15l-3.3 3.2 4.65.6.85 4.9 3.2-3.3-5.4-5.4z"/>
  </svg>
);
const SiTensorflow = ({ color = 'currentColor' }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill={color}>
    <path d="M12 2.667L4 7.333v9.333L12 21.333l8-4.667V7.333L12 2.667zm0 2.333L17.333 8 12 10.667 6.667 8 12 5zm-5.333 4L12 12.333v6.667L6.667 15.667V9zM17.333 9v6.667L12 19v-6.667l5.333-3.333z"/>
  </svg>
);
const SiHtml5 = ({ color = 'currentColor' }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill={color}>
    <path d="M1.605 0 3.32 19.167 12 21.805 20.68 19.167 22.395 0H1.605zM17.65 17.618l-5.65 1.55-5.65-1.55L5.8 13.3h3.08l.18 2.05 2.94.8 2.94-.8.3-3.38H5.58l.55-6.1h11.74l-.2 2.2H8.35l.2 2.2h8.58l-.6 6.768z"/>
  </svg>
);
const SiCss3 = ({ color = 'currentColor' }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill={color}>
    <path d="m1.605 0 1.715 19.167L12 21.805l8.68-2.638L22.395 0H1.605zM17.11 13.3l.3-3.38-8.23.01.2 2.2h5.65l-.3 3.38-2.94.8-2.94-.8-.18-2.05H5.8l.55 6.1 5.65 1.55 5.65-1.55.6-6.768z"/>
  </svg>
);
// --- End of SVG Icons ---


// --- Special Icon Component for HTML/CSS ---
const HtmlCssIcon = () => (
  <span style={{ display: 'flex', gap: '8px' }}>
    <SiHtml5 color="#E34F26" />
    <SiCss3 color="#1572B6" />
  </span>
);


function Skills() {

  // Inject Poppins font ONCE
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

  const skillList = [
    { name: "Python", Icon: SiPython, color: "#3776AB" },
    { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
    { name: "PHP", Icon: SiPhp, color: "#4F5B93" },
    { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
    { name: "React", Icon: SiReact, color: "#61DBFB" },
    { name: "Flutter", Icon: SiFlutter, color: "#02569B" },
    { name: "Firebase", Icon: SiFirebase, color: "#FFCA28" },
    { name: "AI/ML (YOLOv8)", Icon: SiTensorflow, color: "#FF6F00" },
    { name: "HTML & CSS", Icon: HtmlCssIcon } // Gumamit ng special component
  ];

  const sectionStyle = {
    padding: "80px 40px",
    textAlign: "center", // UPDATED: Ibinalik sa center
    backgroundColor: MAIN_BG, 
    fontFamily: "Poppins, sans-serif",
    color: "#fff",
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
    marginBottom: "40px",
    fontWeight: "700",
    color: ACCENT_COLOR, 
    textShadow: `0 0 10px ${ACCENT_COLOR}20`, 
    textAlign: "center", // UPDATED
  };

  const skillsListStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center", // UPDATED: Ibinalik sa center
    gap: "20px",
    listStyle: "none",
    padding: 0,
    margin: 0
  };

  const skillItemStyle = {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    backgroundColor: CARD_BG, 
    color: "#ffffff", 
    fontWeight: "500",
    padding: "12px 24px", 
    borderRadius: "35px", 
    fontSize: "1.1rem", 
    cursor: "default",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
    border: `1px solid ${CARD_BG}`, 
  };

  const iconStyle = {
    fontSize: "1.5rem",
    display: "flex",
    alignItems: "center",
  };

  return (
    <section id="skills" style={sectionStyle}>
      <div style={contentWrapperStyle}>
        <h2 style={headingStyle}>Skills</h2>

        <ul style={skillsListStyle}>
          {skillList.map((skill) => (
            <li
              key={skill.name}
              style={skillItemStyle}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = `0 10px 25px rgba(0,0,0,0.5)`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.3)";
              }}
            >
              <span style={iconStyle}>
                <skill.Icon color={skill.color} />
              </span>
              {skill.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Ginawang 'App' ang default export para gumana sa editor
const App = () => {
  useEffect(() => {
    document.body.style.backgroundColor = MAIN_BG;
  }, []);
  
  return (
    <Skills />
  );
}

export default App;