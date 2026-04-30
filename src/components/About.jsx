import { motion } from "framer-motion";

const stats = [
  { number: "6+", label: "Technologies Learned" },
  { number: "4", label: "Projects Built" },
  { number: "2+", label: "Years of Study" },
  { number: "∞", label: "Hunger to Learn" }
];

const quickFacts = [
  "Java Full Stack Developer Trainee at JSpiders",
  "Strong backend focus: Spring Boot, Hibernate, REST",
  "Building full-stack apps from scratch",
  "Comfortable with both frontend and backend stacks",
  "Exploring system design and scalable architectures",
  "Based in Karnataka, India — open to relocation"
];

export default function About() {
  return (
    <div className="section-wrap" id="about">
      <motion.div
        className="section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <p className="section-label">About Me</p>
        <h2 className="section-title">
          Passionate about
          <br />
          building great software
        </h2>

        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm Charan K B, a Computer Science Engineering student with a deep
              passion for software development. I believe in writing clean,
              efficient code that solves real-world problems.
            </p>
            <p>
              Currently training as a Java Full Stack Developer at{" "}
              <strong className="text-accent">
                JSpiders Rajajinagar, Bangalore
              </strong>{" "}
              — one of India's premier training institutes for Java
              technologies.
            </p>
            <p>
              My primary interest lies in backend development and building
              scalable, robust applications. I enjoy working with Spring Boot,
              REST APIs, and database design to architect systems that perform
              well under pressure.
            </p>

            <div className="about-stats">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <div className="stat-num">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-card">
            <div className="about-card-title">Quick Facts</div>
            <ul className="about-list">
              {quickFacts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
