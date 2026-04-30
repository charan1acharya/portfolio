import { motion } from "framer-motion";

const educationItems = [
  {
    icon: "🎓",
    degree: "Bachelor of Engineering — Computer Science",
    college: "Government Engineering College, Chamarajanagar",
    year: "2023 – 2026"
  },
  {
    icon: "📐",
    degree: "Diploma in Mechanical Engineering",
    college: "Government Polytechnic, Belur",
    year: "2020 – 2023"
  }
];

export default function Education() {
  return (
    <div className="section-wrap" id="education">
      <motion.div
        className="section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <p className="section-label">Education</p>
        <h2 className="section-title">Academic Background</h2>
        <p className="section-subtitle section-subtitle-compact">
          My educational journey that built the foundation for my technical
          career.
        </p>

        <div className="edu-timeline">
          {educationItems.map((education) => (
            <div key={education.degree} className="edu-card">
              <div className="edu-icon">{education.icon}</div>
              <div>
                <div className="edu-degree">{education.degree}</div>
                <div className="edu-college">{education.college}</div>
              </div>
              <div className="edu-year">{education.year}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
