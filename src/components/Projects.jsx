import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { projects } from "../data/projects.js";

const projectFilters = ["All", "React", "Python", "Java"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") {
      return projects;
    }

    return projects.filter((project) => {
      return (
        project.category === activeFilter ||
        project.tags.some((tag) =>
          tag.toLowerCase().includes(activeFilter.toLowerCase())
        )
      );
    });
  }, [activeFilter]);

  return (
    <div className="section-wrap" id="projects">
      <motion.div
        className="section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <p className="section-label">My Work</p>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          A selection of projects I've built to apply and demonstrate my
          technical skills across different domains.
        </p>

        <div className="project-filters" aria-label="Project filters">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`filter-btn${activeFilter === filter ? " active" : ""}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.name}
              className="project-card"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
            >
              <div className="project-num">
                Project {String(index + 1).padStart(2, "0")}
              </div>
              <div className="project-name">{project.name}</div>
              <p className="project-desc">{project.desc}</p>

              <ul className="project-features">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <div className="project-tech-label">Technologies</div>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
