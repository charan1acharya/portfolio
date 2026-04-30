import { motion } from "framer-motion";
import { skills } from "../data/skills.js";

export default function Skills() {
  return (
    <motion.section
      className="section"
      id="skills"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      <p className="section-label">Technical Skills</p>
      <h2 className="section-title">My Tech Stack</h2>
      <p className="section-subtitle">
        A comprehensive set of tools and technologies I've learned and worked
        with during my training and personal projects.
      </p>

      <div className="skills-categories">
        {Object.entries(skills).map(([category, skillItems], categoryIndex) => (
          <div key={category}>
            <div className="skill-category-title">{category}</div>
            <div className="skill-pills">
              {skillItems.map((skill, skillIndex) => (
                <motion.div
                  key={skill.name}
                  className="skill-pill"
                  tabIndex="0"
                  title={skill.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.35,
                    delay: categoryIndex * 0.04 + skillIndex * 0.03
                  }}
                  whileHover={{ y: -4, scale: 1.03 }}
                >
                  <span className="pill-icon">{skill.icon}</span>
                  <span>{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
