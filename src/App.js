import React from "react";
// import Navbar from "./components/Navbar"; // Tinanggal
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Resume from "./components/Resume";
import Qualifications from "./components/Qualifications";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import "./App.css";

function App() {
  return (
    <div>
      {/* <Navbar /> */} {/* Tinanggal */}
      <Home />
      <About />
      <Skills />
      <Resume />
      <Qualifications />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;