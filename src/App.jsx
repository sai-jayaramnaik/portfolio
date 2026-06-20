import "./App.css";

function App() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <h1>Sai Jayaram Naik</h1>
        <h2>Full Stack Developer</h2>

        <p>
          Aspiring Full Stack Developer with hands-on experience in React,
          JavaScript, Python, FastAPI, Node.js, Express.js, MongoDB and MySQL.
        </p>

        <button>Download Resume</button>
      </section>

      {/* About */}
      <section className="card">
        <h2>About Me</h2>
        <p>
          Computer Science Engineering student passionate about building
          modern web applications, backend systems and AI-powered solutions.
        </p>
      </section>

      {/* Skills */}
      <section className="card">
        <h2>Technical Skills</h2>

        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Python</span>
          <span>FastAPI</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MongoDB</span>
          <span>MySQL</span>
          <span>Git</span>
          <span>GitHub</span>
        </div>
      </section>

      {/* Projects */}
      <section className="card">
        <h2>Projects</h2>

        <div className="project">
          <h3>Portfolio Website</h3>
          <p>
            Developed a responsive portfolio website using React and reusable
            UI components.
          </p>
        </div>

        <div className="project">
          <h3>Task Management Application</h3>
          <p>
            Built a task management application with CRUD operations using
            React, JavaScript and CSS.
          </p>
        </div>

        <div className="project">
          <h3>AI Voice Agent</h3>
          <p>
            Developed a real-time appointment booking system using Retell AI,
            Twilio APIs and n8n automation.
          </p>
        </div>

        <div className="project">
          <h3>Cognitive Interview Evaluation System</h3>
          <p>
            AI-powered interview simulation platform supporting text, voice
            and video interactions.
          </p>
        </div>
      </section>

      {/* Education */}
      <section className="card">
        <h2>Education</h2>

        <h3>B.Tech - Computer Science Engineering</h3>
        <p>Avanthi Institute of Engineering and Technology (2022 - 2026)</p>
      </section>

      {/* Contact */}
      <section className="card">
        <h2>Contact</h2>

        <p>📱 7780453994</p>
        <p>📧 your-email@gmail.com</p>
        <p>💻 GitHub: github.com/yourusername</p>
        <p>🔗 LinkedIn: linkedin.com/in/yourprofile</p>
      </section>

      <footer>
        <p>© 2026 Sai Jayaram Naik | Full Stack Developer</p>
      </footer>
    </div>
  );
}

export default App;