import React from "react";
import { 
  AiOutlineHome, AiOutlineUser, AiOutlineAppstore, 
  AiOutlineProfile, AiOutlineBook, AiOutlineProject, AiOutlineMail 
} from "react-icons/ai";

const Navbar = () => {
  const links = [
    { href: "#home", label: "Home", icon: <AiOutlineHome /> },
    { href: "#about", label: "About", icon: <AiOutlineUser /> },
    { href: "#skills", label: "Skills", icon: <AiOutlineAppstore /> },
    { href: "#resume", label: "Resume", icon: <AiOutlineProfile /> },
    { href: "#qualifications", label: "Qualifications", icon: <AiOutlineBook /> },
    { href: "#projects", label: "Projects", icon: <AiOutlineProject /> },
    { href: "#contact", label: "Contact", icon: <AiOutlineMail /> },
  ];

  const handleScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="logo">Manguiran Portfolio</div>

        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={(e) => handleScroll(e, link.href)}>
                {link.icon}
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <style>{`
        nav.navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 50px;
          background-color: #000;
          font-family: 'Poppins', sans-serif;
          position: fixed;
          width: 100%;
          top: 0;
          z-index: 1000;
          box-sizing: border-box;
        }

        .logo {
          color: #3b82f6;
          font-size: 1.35rem;
          font-weight: 600;
          letter-spacing: 1px;
          white-space: nowrap;
        }

        ul.nav-links {
          display: flex;
          gap: 30px;
          list-style: none;
          flex-wrap: nowrap; /* horizontal, no wrap */
          overflow-x: auto;  /* horizontal scroll if needed */
        }

        ul.nav-links li a {
          color: #fff;
          text-decoration: none;
          display: flex;
          align-items: center; /* icon + text inline */
          gap: 8px;
          font-weight: 500;
          white-space: nowrap;
          transition: color 0.3s, transform 0.3s;
        }

        ul.nav-links li a .icon {
          font-size: 1.2rem;
          transition: transform 0.3s, color 0.3s;
        }

        ul.nav-links li a:hover {
          color: #007bff;
        }

        ul.nav-links li a:hover .icon {
          transform: scale(1.2); /* only scale, no rotate */
          color: #007bff;
        }

        @media (max-width: 900px) {
          nav.navbar {
            padding: 10px 20px;
          }
          ul.nav-links {
            gap: 15px; /* still horizontal, no dropdown */
          }
        }

        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </>
  );
};

export default Navbar;
