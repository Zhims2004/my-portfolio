import React, { useEffect } from "react";

// --- Custom Inline SVG Icons (for social links) ---
const FacebookIcon = ({ color, size = 18 }) => (
  <svg fill={color} height={size} viewBox="0 0 24 24" width={size}>
    <path d="M14 11h-2v-3c0-.552.447-1 1-1h.5c.276 0 .5-.224.5-.5s-.224-.5-.5-.5h-2c-1.654 0-3 1.346-3 3v3h-2c-.553 0-1 .447-1 1s.447 1 1 1h2v7c0 .553.447 1 1 1s1-.447 1-1v-7h2c.553 0 1-.447 1-1s-.447-1-1-1z"/>
  </svg>
);

const TwitterIcon = ({ color, size = 18 }) => (
  <svg fill={color} height={size} viewBox="0 0 24 24" width={size}>
    <path d="M22.46 6c-.6.3-1.2.4-1.9.5.7-.4 1.2-1 1.4-1.8-.6.4-1.3.6-2 .8-.6-.6-1.5-1-2.4-1-1.7 0-3.2 1.5-3.2 3.3 0 .3 0 .5.1.7-2.7-.1-5.2-1.4-6.8-3.4-.3.5-.4 1-.4 1.7 0 1.1.6 2.1 1.5 2.7-.5 0-1-.2-1.4-.4v.1c0 1.6 1.1 2.9 2.6 3.2-.3.1-.6.1-.9.1-.2 0-.4 0-.6-.1.4 1.3 1.6 2.2 3.1 2.2-1.1.9-2.5 1.4-4 1.4H2c1.5 1 3.2 1.5 5 1.5 6 0 9.3-5 9.3-9.3v-.4c.7-.5 1.3-1.1 1.7-1.8z"/>
  </svg>
);

const InstagramIcon = ({ color, size = 18 }) => (
  <svg fill={color} height={size} viewBox="0 0 24 24" width={size}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.053 1.805.248 2.227.417.566.223.96.496 1.363.899.403.403.676.8 1.079 1.366.17.42.363.95.413 2.12.057 1.266.07 1.646.07 4.85s-.013 3.583-.07 4.85c-.053 1.17-.248 1.805-.413 2.227-.223.566-.496.96-.899 1.363-.403.403-.8.676-1.366 1.079-.42.17-.95.363-2.12.413-1.266.057-1.646.07-4.85.07s-3.583-.013-4.85-.07c-1.17-.053-1.805-.248-2.227-.413-.566-.223-.96-.496-1.363-.899-.403-.403-.676-.8-1.079-1.366-.17-.42-.363-.95-.413-2.12-.057-1.266-.07-1.646-.07-4.85s.013-3.583.07-4.85c.053 1.17.248 1.805.413-2.227.223.566.496.96.899-1.363.403.403.8.676 1.366-1.079.42-.17.95.363 2.12.413C8.417 2.175 8.796 2.163 12 2.163zm0 1.802C9.04 3.965 8.71 3.978 7.47 4.033c-1.1.048-1.65.23-2.02.385-.45.19-.75.405-1.05.71-.3.3-.51.6-.7 1.05-.15.37-.34.92-.38 2.02-.05 1.24-.07 1.57-.07 4.78 0 3.21.01 3.54.07 4.78.05 1.1.23 1.65.38 2.02.19.45.41.75.71 1.05.3.3.6.51 1.05.7.37.15.92.34 2.02.38 1.24.05 1.57.07 4.78.07 3.21 0 3.54-.01 4.78-.07 1.1-.05 1.65-.23 2.02-.38.45-.19.75-.41 1.05-.71.3-.3.51-.6.7-1.05.15-.37.34-.92.38-2.02.05-1.24.07-1.57.07-4.78 0-3.21-.01-3.54-.07-4.78-.05-1.1-.23-1.65-.38-2.02-.19-.45-.41-.75-.71-1.05-.3-.3-.6-.51-1.05-.7-.37-.15-.92-.34-2.02-.38-1.24-.05-1.57-.07-4.78-.07zM12 9.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5zm0 6.3a4.05 4.05 0 1 1 0-8.1 4.05 4.05 0 0 1 0 8.1zm6.3-7.8a.9.9 0 1 1-1.8 0 .9.9 0 0 1 1.8 0z"/>
  </svg>
);

const LinkedInIcon = ({ color, size = 18 }) => (
  <svg fill={color} height={size} viewBox="0 0 24 24" width={size}>
    <path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10zm-6.1 4.8c-.3 0-.5 0-.7-.1-.2-.1-.4-.2-.5-.4-.1-.2-.2-.4-.2-.7 0-.3.1-.5.2-.7.1-.2.3-.4.5-.4.2 0 .4.1.5.2s.3.3.4.4c.1.2.1.4.1.7 0 .3-.1.5-.2.7-.1.2-.3.4-.5.4zm-1.1-6.1h-2v7.7h2v-7.7zm-3.3 0h-2v7.7h2v-7.7zm-2.2-1.7c-.5 0-.9-.2-1.2-.5-.3-.3-.5-.7-.5-1.2s.2-.9.5-1.2.7-.5 1.2-.5.9.2 1.2.5.5.7.5 1.2-.2.9-.5 1.2c-.3.3-.7.5-1.2.5z"/>
  </svg>
);

// --- SVG Icons para sa Navbar ---
const HomeIcon = ({ color = 'currentColor' }) => (
  <svg height="16" width="16" viewBox="0 0 24 24" fill={color}><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8h5z"/></svg>
);
const AboutIcon = ({ color = 'currentColor' }) => (
  <svg height="16" width="16" viewBox="0 0 24 24" fill={color}><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
);
const SkillsIcon = ({ color = 'currentColor' }) => (
  <svg height="16" width="16" viewBox="0 0 24 24" fill={color}><path d="M19.4 12.39 17 10.5V9.4l2.4-1.89c.34-.28.34-.78 0-1.06l-4.1-3.25c-.34-.28-.8-.28-1.14 0L12 5.1 9.8 3.2c-.34-.28-.8-.28-1.14 0L4.6 6.45c-.34.28-.34.78 0 1.06L7 9.4v1.1L4.6 12.4c-.34.28-.34.78 0 1.06l4.1 3.25c.34.28.8.28 1.14 0L12 14.8l2.2 1.89c.34.28.8.28 1.14 0l4.1-3.25c.34-.28.34-.78 0-1.06zM12 13.1l-3.5-2.6L12 8l3.5 2.5-3.5 2.6z"/></svg>
);
const ResumeIcon = ({ color = 'currentColor' }) => (
  <svg height="16" width="16" viewBox="0 0 24 24" fill={color}><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
);
const QualificationsIcon = ({ color = 'currentColor' }) => (
  <svg height="16" width="16" viewBox="0 0 24 24" fill={color}><path d="M12 2l-5.5 9h11L12 2zm0 3.84L13.93 9h-3.86L12 5.84zM17.5 13c-2.49 0-4.5 2.01-4.5 4.5s2.01 4.5 4.5 4.5 4.5-2.01 4.5-4.5-2.01-4.5-4.5-4.5zm0 7c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zM3 21.5h8v-8H3v8zm2-6h4v4H5v-4z"/></svg>
);
const ProjectsIcon = ({ color = 'currentColor' }) => (
  <svg height="16" width="16" viewBox="0 0 24 24" fill={color}><path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/></svg>
);
const ContactIcon = ({ color = 'currentColor' }) => (
  <svg height="16" width="16" viewBox="0 0 24 24" fill={color}><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>
);

// --- Function para sa Smooth Scroll ---
// Idinagdag ito para magamit ng Navbar at Home component
const handleSmoothScroll = (e) => {
  e.preventDefault();
  const href = e.currentTarget.getAttribute('href');
  
  // Para sa "#home", mag-scroll sa taas
  if (href === "#home") {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
    return;
  }
  
  // Para sa ibang links, hanapin ang element at mag-scroll doon
  const targetElement = document.querySelector(href);
  if (targetElement) {
    // Kinakalkula ang posisyon ng element at binabawasan ng espasyo para sa navbar
    const headerOffset = 80; // Pwedeng i-adjust 'to kung gaano kataas ang navbar
    const elementPosition = targetElement.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

// --- Styling Constants ---
const ACCENT_COLOR = "#00ffff"; 
const MAIN_BG = "#111217";     
const CARD_BG = "#1b1c21";

// --- Navbar Component ---
const Navbar = () => {
  const navStyle = {
    backgroundColor: CARD_BG, 
    padding: "15px 40px",
    position: "fixed", 
    top: 0,
    left: 0,
    right: 0,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 1000,
    boxShadow: "0 2px 10px rgba(0,0,0,0.5)",
    fontFamily: "Poppins, sans-serif",
  };

  const logoStyle = {
    color: "#ffffff",
    fontSize: "1.2rem",
    fontWeight: "600",
  };

  const navLinksContainer = {
    display: "flex",
    gap: "25px",
  };

  const navLinkStyle = {
    color: "#ffffff",
    textDecoration: "none",
    fontSize: "0.9rem",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    transition: "color 0.3s",
  };
  
  const navLinkHover = (e) => {
    e.currentTarget.style.color = ACCENT_COLOR;
  };
  
  const navLinkOut = (e) => {
     if (e.currentTarget.getAttribute('href') !== '#home') {
       e.currentTarget.style.color = "#ffffff";
     }
  };

  const activeLinkStyle = {
    ...navLinkStyle,
    color: ACCENT_COLOR, 
  };

  return (
    <nav style={navStyle}>
      <div style={logoStyle}>Manguiran Portfolio</div>
      <div style={navLinksContainer}>
        {/* Idinagdag ang onClick={handleSmoothScroll} sa lahat ng links */}
        <a href="#home" style={activeLinkStyle} onMouseOver={navLinkHover} onMouseOut={navLinkOut} onClick={handleSmoothScroll}>
          <HomeIcon /> Home
        </a>
        <a href="#about" style={navLinkStyle} onMouseOver={navLinkHover} onMouseOut={navLinkOut} onClick={handleSmoothScroll}>
          <AboutIcon /> About
        </a>
        <a href="#skills" style={navLinkStyle} onMouseOver={navLinkHover} onMouseOut={navLinkOut} onClick={handleSmoothScroll}>
          <SkillsIcon /> Skills
        </a>
        <a href="#resume" style={navLinkStyle} onMouseOver={navLinkHover} onMouseOut={navLinkOut} onClick={handleSmoothScroll}>
          <ResumeIcon /> Resume
        </a>
        <a href="#qualifications" style={navLinkStyle} onMouseOver={navLinkHover} onMouseOut={navLinkOut} onClick={handleSmoothScroll}>
          <QualificationsIcon /> Qualifications
        </a>
        <a href="#projects" style={navLinkStyle} onMouseOver={navLinkHover} onMouseOut={navLinkOut} onClick={handleSmoothScroll}>
          <ProjectsIcon /> Projects
        </a>
        <a href="#contact" style={navLinkStyle} onMouseOver={navLinkHover} onMouseOut={navLinkOut} onClick={handleSmoothScroll}>
          <ContactIcon /> Contact
        </a>
      </div>
    </nav>
  );
};


// --- Home Component ---
const Home = () => {
  // useEffect to load Poppins font
  useEffect(() => {
    // Set body background color
    document.body.style.backgroundColor = MAIN_BG;

    const existingLink = document.querySelector("link[href*='Poppins']");
    if (!existingLink) {
      const poppins = document.createElement("link");
      poppins.href =
        "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap"; 
      poppins.rel = "stylesheet";
      document.head.appendChild(poppins);
    }
  }, []);

  // --- Styles for the overall layout ---
  const homeSectionStyle = {
    backgroundColor: MAIN_BG, 
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center", 
    fontFamily: "Poppins, sans-serif",
    padding: "80px 40px 40px 40px", 
    boxSizing: "border-box",
    color: "#ffffff",
  };

  const contentWrapper = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "35px",
    maxWidth: "1300px", 
    width: "100%",
  };

  // --- Content Styles (Left Side) ---
  const contentLeft = {
    flex: "1",
    zIndex: "1",
  };

  const greeting = {
    fontSize: "1.5rem",
    fontWeight: "400",
    marginBottom: "15px", 
    color: "#e0e0e0",
  };

  const nameHeading = {
    fontSize: "5rem",
    fontWeight: "800",
    lineHeight: "1.0", 
    marginBottom: "15px",
  };

  const profession = {
    fontSize: "2rem",
    fontWeight: "600",
    color: ACCENT_COLOR, 
    marginBottom: "20px",
  };

  const bioText = {
    fontSize: "1rem",
    color: "#a0a0a0",
    lineHeight: "1.6",
    marginBottom: "30px",
    maxWidth: "500px",
  };

  // --- Social Icons & Button Styles ---
  const socialIcons = {
    display: "flex",
    gap: "15px",
    marginBottom: "30px",
  };

  const socialIconStyle = {
    color: "#e0e0e0",
    width: "40px",
    height: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    border: "1px solid #444",
    transition: "background-color 0.3s, color 0.3s, border-color 0.3s",
    textDecoration: "none",
  };
  
  const socialIconHover = (e) => {
    e.currentTarget.style.backgroundColor = ACCENT_COLOR;
    e.currentTarget.style.color = MAIN_BG; 
    e.currentTarget.style.borderColor = ACCENT_COLOR;
  };
  const socialIconOut = (e) => {
    e.currentTarget.style.backgroundColor = "transparent";
    e.currentTarget.style.color = "#e0e0e0";
    e.currentTarget.style.borderColor = "#444";
  };


  const buttonStyle = {
    padding: "12px 25px",
    backgroundColor: ACCENT_COLOR,
    color: MAIN_BG, 
    borderRadius: "30px", 
    textDecoration: "none",
    fontWeight: "600",
    display: "inline-block",
    border: `2px solid ${ACCENT_COLOR}`,
    transition: "background-color 0.3s, color 0.3s, box-shadow 0.3s",
    boxShadow: `0 5px 15px ${ACCENT_COLOR}30`,
    cursor: "pointer",
  };
  
  const buttonHover = (e) => {
    e.currentTarget.style.backgroundColor = "transparent";
    e.currentTarget.style.color = ACCENT_COLOR;
    e.currentTarget.style.boxShadow = `0 5px 25px ${ACCENT_COLOR}50`;
  };
  const buttonOut = (e) => {
    e.currentTarget.style.backgroundColor = ACCENT_COLOR;
    e.currentTarget.style.color = MAIN_BG; 
    e.currentTarget.style.boxShadow = `0 5px 15px ${ACCENT_COLOR}30`;
  };


  // --- Image Styles (Right Side) ---
  const imageContainerRight = {
    flex: "0 0 400px", 
    position: "relative",
    height: "460px", 
    overflow: "hidden",
    clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", 
  };

  const imgStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  };

  return (
    <React.Fragment> 
      <Navbar /> 
      <section id="home" style={homeSectionStyle}>
        <div style={contentWrapper}>
          {/* Left Content */}
          <div style={contentLeft}>
            <p style={greeting}>Hello, I'm <span style={{color: ACCENT_COLOR, fontWeight: 600}}>Jims Michael C. Manguiran</span></p>
            
            <h1 style={nameHeading}>
              Frontend/Backend<br />Developer
            </h1>
            
            <h2 style={profession}>
               And a Beginner Developer
            </h2>

            <p style={bioText}>
              A passionate developer specializing in mobile apps, web development,
              and full-stack systems.
            </p>

            <div style={socialIcons}>
              {/* Inayos ang link */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={socialIconStyle} onMouseOver={socialIconHover} onMouseOut={socialIconOut}>
                <FacebookIcon color="#e0e0e0" />
              </a>
              {/* Inayos ang link */}
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={socialIconStyle} onMouseOver={socialIconHover} onMouseOut={socialIconOut}>
                <TwitterIcon color="#e0e0e0" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={socialIconStyle} onMouseOver={socialIconHover} onMouseOut={socialIconOut}>
                <InstagramIcon color="#e0e0e0" />
              </a>
              {/* Inayos ang link */}
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={socialIconStyle} onMouseOver={socialIconHover} onMouseOut={socialIconOut}>
                <LinkedInIcon color="#e0e0e0" />
              </a>
            </div>

            <a
              href="#projects"
              style={buttonStyle}
              onMouseOver={buttonHover}
              onMouseOut={buttonOut}
              onClick={handleSmoothScroll} // Idinagdag ang onClick dito
            >
              View My Projects
            </a>
          </div>

          {/* Right Image */}
          <div style={imageContainerRight}>
            <img src="Jims.jpg" alt="Profile" style={imgStyle} />
          </div>
        </div>
      </section>
    </React.Fragment>
  );
};

export default Home;