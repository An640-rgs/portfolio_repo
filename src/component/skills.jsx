import React from "react";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "Git",
  "MongoDB",
];

function Skills() {
  return (
    <section>
      <h2>Skills</h2>
      <ul style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {skills.map((skill, index) => (
          <li key={index} style={{ border: "1px solid #ccc", padding: "10px" }}>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
