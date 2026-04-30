import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../data/profile.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        Charan<span>.</span>
      </div>
      <div className="footer-links">
        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="footer-link"
        >
          <FiLinkedin /> LinkedIn
        </a>
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="footer-link"
        >
          <FiGithub /> GitHub
        </a>
        <a href={`mailto:${profile.email}`} className="footer-link">
          <FiMail /> Email
        </a>
      </div>
      <p className="footer-copy">
        © 2025 Charan K B · Java Full Stack Developer · Made with React.js
      </p>
    </footer>
  );
}
