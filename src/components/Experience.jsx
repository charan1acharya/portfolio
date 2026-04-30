import { motion } from "framer-motion";

const experiencePoints = [
  "Comprehensive training in Core Java, OOP principles, and advanced Java concepts",
  "Hands-on experience with Spring Framework: Core, MVC, Boot, and REST API development",
  "Database management with MySQL and Oracle SQL using JDBC and Hibernate ORM",
  "Frontend development with HTML5, CSS3, JavaScript ES6+, and React.js",
  "Building end-to-end full stack applications with real-world project assignments",
  "Version control with Git and collaboration tools for team-based development"
];

export default function Experience() {
  return (
    <motion.section
      className="section"
      id="experience"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      <p className="section-label">Experience</p>
      <h2 className="section-title">Training & Experience</h2>
      <p className="section-subtitle section-subtitle-compact">
        Hands-on training in Java Full Stack Development at one of Bangalore's
        top tech institutes.
      </p>

      <div className="exp-card">
        <div className="exp-logo">🏫</div>
        <div>
          <div className="exp-company">JSpiders Rajajinagar</div>
          <div className="exp-role">Java Full Stack Developer Trainee</div>
          <div className="exp-duration">
            Bangalore, Karnataka · Ongoing Training
          </div>
          <ul className="exp-points">
            {experiencePoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </motion.section>
  );
}
