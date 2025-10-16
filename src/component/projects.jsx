import React from "react";

const projectData = [
  {
    title: "Portfolio Website",
    description: "A personal portfolio built with React and styled-components.",
    technologies: ["React", "Styled-Components"],
    link: "https://github.com/yourusername/portfolio",
  },
  {
    title: "Task Manager App",
    description: "A task manager built with MERN stack and JWT authentication.",
    technologies: ["React", "Node.js", "MongoDB"],
    link: "https://github.com/yourusername/task-manager",
  },
];

function Projects() {
  return (
    <section>
      <h2>Projects</h2>
      {projectData.map((project, index) => (
        <div key={index}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <p>
            <strong>Technologies:</strong> {project.technologies.join(", ")}
          </p>
          <a href={project.link} target="_blank" rel="noopener noreferrer">
            View Project
          </a>
        </div>
      ))}
    </section>
  );
}

export default Projects;
