import { motion } from "framer-motion";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { profile } from "../data/profile.js";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="hero-badge">Available for Opportunities</div>
          <h1 className="hero-name">
            Charan
            <br />
            <span>K B</span>
          </h1>
          <p className="hero-title">Java Full Stack Developer</p>
          <p className="hero-desc">
            Passionate Computer Science Engineering student and Java Full Stack
            Developer trainee, building scalable applications and learning
            modern technologies at JSpiders, Bangalore.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">
              View Projects <FiArrowRight />
            </a>
            <a
              href={profile.resumeUrl}
              className="btn-secondary"
              download="Charan-KB-Resume.pdf"
            >
              <FiDownload /> Download Resume
            </a>
            <a href="#contact" className="btn-secondary">
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-avatar"
          initial={{ opacity: 0, scale: 0.92, x: 32 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
        >
          <div className="avatar-ring" />
          <img
            src={profile.profileImageUrl}
            alt="Charan K B profile"
            className="profile-image"
            onError={(event) => {
              event.currentTarget.src = profile.profileImageFallback;
            }}
          />
          <div className="avatar-label">{profile.role}</div>
        </motion.div>
      </div>
    </section>
  );
}
