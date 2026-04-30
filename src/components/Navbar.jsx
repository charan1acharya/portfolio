import { useEffect, useState } from "react";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";

const navigationLinks = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Education",
  "Contact"
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("portfolio-theme") || "dark";
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const closeMenu = () => setIsMenuOpen(false);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  return (
    <>
      <nav className={`navbar${isScrolled ? " scrolled" : ""}`}>
        <div className="nav-logo">
          Charan<span>.</span>
        </div>

        <ul className="nav-links">
          {navigationLinks.map((link) => (
            <li key={link}>
              <a href={link === "Home" ? "#home" : `#${link.toLowerCase()}`}>
                {link}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="nav-cta">
              Hire Me
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>

          <button
            className="hamburger"
            onClick={() => setIsMenuOpen((currentState) => !currentState)}
            aria-label="Menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${isMenuOpen ? " open" : ""}`}>
        {navigationLinks.map((link) => (
          <a
            key={link}
            href={link === "Home" ? "#home" : `#${link.toLowerCase()}`}
            onClick={closeMenu}
          >
            {link}
          </a>
        ))}
        <a href="#contact" onClick={closeMenu} className="mobile-menu-cta">
          Hire Me →
        </a>
      </div>
    </>
  );
}
