const projects = [
  {
    name: "AI Clinic Booking System",
    description: "WhatsApp AI appointment booking system for hospitals.",
  },
  {
    name: "Movie App",
    description: "A React application for displaying and filtering movies.",
  },
  {
    name: "Todo Application",
    description: "A task management application built with Redux.",
  },
];

export default function Projects() {
  return (
    <main className="content">
      <h1>My Projects</h1>

      <div className="project-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h2>{project.name}</h2>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
