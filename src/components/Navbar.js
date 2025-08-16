import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      let currentSection = "";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 80; // Offset for navbar height
        const sectionHeight = section.clientHeight;

        if (
          window.scrollY >= sectionTop &&
          window.scrollY < sectionTop + sectionHeight
        ) {
          currentSection = section.getAttribute("id");
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="navbar">
      <a href="#about" className={activeSection === "about" ? "active" : ""}>
        About
      </a>
      <a href="#skills" className={activeSection === "skills" ? "active" : ""}>
        Experience
      </a>
      <a
        href="#projects"
        className={activeSection === "projects" ? "active" : ""}
      >
        Projects
      </a>
      <a
        href="#contact"
        className={activeSection === "contact" ? "active" : ""}
      >
        Contact
      </a>
    </nav>
  );
}

export default Navbar;
