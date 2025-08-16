import "./Timeline.css";

function Timeline() {
  const experiences = [
    {
      title: "Tech Intern",
      date: "Feb 2023 - July 2023 | Madison School District | Rexburg, ID",
      description:
        "Gained hands-on experience with computer hardware, projectors, and IT inventory while assisting in organizing equipment and developing a foundational understanding of IT systems and troubleshooting.",
    },
    {
      title: "Missionary",
      date: "July 2023 - Jan 2025 | The Church of Jesus Christ of Latter-day Saints | Romania",
      description:
        "Voluntarily served as a missionary, teaching, assisting communities, and gaining cultural skills, including proficiency in Romanian.",
    },
    {
      title: "Part-time Store Manager",
      date: "June 2025 - Current | Claire's | Rexburg, ID",
      description:
        "Managed daily store operations, assisted customers, performed ear piercings, and maintained inventory and visual standards.",
    },
    // add more as needed
  ];

  return (
    <section id="skills">
      <h2>Experience</h2>
      <div className="timeline">
        {experiences.map((exp, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>{exp.title}</h3>
              <span className="timeline-date">{exp.date}</span>
              <p>{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Timeline;
