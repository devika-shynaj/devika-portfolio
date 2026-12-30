
import { useEffect, useRef, useState } from "react";
import {
  Code2,
  Globe,
  Mail,
  ArrowUpRight,
  Volume2,
  Pause,
  Play,
  Download,
  Sparkles,
  Menu,
  X
} from "lucide-react";

const EMAIL = "devikashynaj0487@gmail.com";
const GITHUB = "https://github.com/devika-shynaj";
const LINKEDIN = "https://www.linkedin.com/in/devika-shynaj/";

const summary =
  "Hello! My name is Devika. I am a Python Full Stack Developer with a Master of Computer Applications degree. I have knowledge of Python, Django, React.js, HTML, CSS, JavaScript, and databases such as MySQL and PostgreSQL. I gained practical development experience through my internship and academic projects. I enjoy building user-friendly web applications, learning new technologies, and solving real-world problems. I look forward to contributing to a professional software development team. Thank you!";

const projects = [
  {
    title: "Career Path Recommendation System",
    type: "Web Application",
    description:
      "A web application designed to help users explore suitable career paths based on their interests and skills. The frontend is built with React.js, the backend uses Django and Python, and PostgreSQL manages the data.",
    tech: ["React.js", "Django", "Python", "PostgreSQL"],
    number: "01"
  },
  {
    title: "Braille Reader",
    type: "Academic Project",
    description:
      "An academic project focused on Braille reading functionality. It uses Flutter and Dart for the frontend, Django and Python for the backend, SQLite for data, and machine learning and image-processing tools.",
    tech: ["Flutter", "Dart", "Django", "SQLite", "TensorFlow", "OpenCV"],
    number: "02"
  },
  {
    title: "Smart Asset & Inventory Management System",
    type: "Full Stack Application",
    description:
      "An application that helps organizations manage and track assets and inventory. It includes asset management, inventory tracking, and asset assignment features, using Python, Django, and React.js.",
    tech: ["Python", "Django", "React.js"],
    number: "03"
  },
  {
    title: "Online Boutique",
    type: "Web Application",
    description:
      "A web application for dress stitching management that connects customers with designers and helps manage dress designs and stitching requests. It was developed using Python and Django.",
    tech: ["Python", "Django"],
    number: "04"
  },
  {
    title: "Movie Website",
    type: "Frontend Project",
    description:
      "A movie browsing website inspired by streaming platforms. Visitors can explore movie content and view movie information. The interface was developed using React.js.",
    tech: ["React.js", "JavaScript", "CSS"],
    number: "05"
  }
];

const skills = [
  ["Programming", "Python", "PHP", "JavaScript"],
  ["Frontend", "HTML", "CSS", "Bootstrap", "React.js"],
  ["Backend", "Django"],
  ["Databases", "MySQL", "PostgreSQL", "SQLite"],
  ["Tools", "VS Code", "Docker", "Git", "GitHub"],
  ["Other", "Generative AI", "REST APIs"]
];

function speak(text, setSpeaking, setMessage) {
  if (!("speechSynthesis" in window)) {
    setMessage("Audio playback is not supported by this browser.");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.94;
  utterance.pitch = 1.08;

  const voices = window.speechSynthesis.getVoices();
  const femaleVoice = voices.find(v =>
    /female|samantha|zira|aria|jenny|google.*us english/i.test(v.name)
  );

  if (femaleVoice) utterance.voice = femaleVoice;

  utterance.onstart = () => {
    setSpeaking(true);
    setMessage("");
  };

  utterance.onend = () => setSpeaking(false);

  utterance.onerror = () => {
    setSpeaking(false);
    setMessage("Audio could not start. Please press Play.");
  };

  window.speechSynthesis.speak(utterance);
}

function AudioButton({ text, label, activeId, setActiveId, id }) {
  const [speaking, setSpeaking] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (activeId !== id && speaking) {
      window.speechSynthesis?.cancel();
      setSpeaking(false);
    }
  }, [activeId, id, speaking]);

  const play = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      setActiveId("");
    } else {
      setActiveId(id);
      speak(text, setSpeaking, setMessage);
    }
  };

  return (
    <div className="audio-wrap">
      <button
        className="audio-btn"
        onClick={play}
        aria-label={`${speaking ? "Pause" : "Play"} ${label}`}
      >
        {speaking ? (
          <Pause size={17} />
        ) : (
          <Play size={17} fill="currentColor" />
        )}
        {speaking ? "Pause audio" : "Listen"}
      </button>

      {message && <span className="audio-note">{message}</span>}
    </div>
  );
}

export default function App() {
  const [activeId, setActiveId] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [autoplayNotice, setAutoplayNotice] = useState(false);
  const autoAttempted = useRef(false);

  useEffect(() => {
    if (autoAttempted.current) return;

    autoAttempted.current = true;

    const timer = setTimeout(() => {
      if (!window.speechSynthesis) return;

      const utterance = new SpeechSynthesisUtterance(summary);
      utterance.lang = "en-US";
      utterance.rate = 0.94;
      utterance.pitch = 1.08;

      const voices = window.speechSynthesis.getVoices();
      const femaleVoice = voices.find(v =>
        /female|samantha|zira|aria|jenny|google.*us english/i.test(v.name)
      );

      if (femaleVoice) utterance.voice = femaleVoice;

      utterance.onstart = () => setAutoplayNotice(false);
      utterance.onerror = () => setAutoplayNotice(true);

      try {
        window.speechSynthesis.speak(utterance);
        setAutoplayNotice(true);
      } catch {
        setAutoplayNotice(true);
      }
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  const stopAll = () => {
    window.speechSynthesis?.cancel();
    setActiveId("");
  };

  return (
    <div
      className="site-shell"
      onClick={() => menuOpen && setMenuOpen(false)}
    >
      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-mark">D</span> devika
          <span className="brand-dot">.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={e => {
            e.stopPropagation();
            setMenuOpen(!menuOpen);
          }}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a className="nav-contact" href="#contact">
            Contact <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="pulse-dot"></span>
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <p className="hello">Hello, I'm</p>
            <h1>
              Devika <span>PS</span><i>.</i>
            </h1>

            <h2>
              Python Full Stack <em>Developer</em>
            </h2>

            <p className="hero-text">
              I build thoughtful, user-friendly web experiences with Python,
              Django and modern frontend technologies.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a
                className="outline-btn"
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`}
                target="_blank"
                rel="noreferrer"
              >
                Get in touch <Mail size={16} />
              </a>

              <a
                className="outline-btn"
                href="/resume.pdf"
                download="Devika_PS_Resume.pdf"
              >
                <Download size={17} />
                Download Resume
              </a>
            </div>

            <div className="socials">
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Code2 />
              </a>

              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Globe />
              </a>

              <a href={`mailto:${EMAIL}`} aria-label="Email">
                <Mail />
              </a>
            </div>
          </div>

          <div className="hero-art">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="portrait-card">
              <div className="portrait-placeholder">
                <img
                  src="/profile.webp"
                  alt="Devika PS"
                  className="profile-photo"
                />
              </div>

              <div className="photo-tag">
                <Sparkles size={14} /> Creative mind. Clean code.
              </div>
            </div>

            <div className="floating-chip chip-code">
              <Code2 size={17} /> Python • Django
            </div>

            <div className="floating-chip chip-react">✦ React.js</div>
          </div>

          <a href="#about" className="scroll-cue">
            SCROLL TO EXPLORE <span></span>
          </a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>

          <div className="section-heading-row">
            <h2>
              Building ideas into <span>experiences.</span>
            </h2>
            <span className="heading-star">✳</span>
          </div>

          <div className="about-grid">
            <div>
              <p className="lead">
                I'm a motivated Python Full Stack Developer with an MCA and a
                passion for creating useful digital products.
              </p>

              <p className="muted">
                I have practical exposure to frontend and backend development
                through my internship and academic projects. I enjoy learning
                new technologies, solving problems, and working with a team to
                turn ideas into working applications.
              </p>

              <div className="summary-audio">
                <div className="audio-icon">
                  <Volume2 />
                </div>

                <div className="audio-copy">
                  <strong>Hear my introduction</strong>
                  <span>Professional summary · English</span>
                </div>

                <AudioButton
                  text={summary}
                  label="professional summary"
                  id="summary"
                  activeId={activeId}
                  setActiveId={setActiveId}
                />
              </div>

              {autoplayNotice && (
                <p className="autoplay-hint">
                  Your browser may block automatic audio. Press “Listen” to
                  hear my introduction.
                </p>
              )}
            </div>

            <div className="about-stats">
              <div className="stat">
                <strong>MCA</strong>
                <span>Master's Degree</span>
              </div>

              <div className="stat">
                <strong>5</strong>
                <span>Portfolio Projects</span>
              </div>

              <div className="stat">
                <strong>Python</strong>
                <span>Core Development</span>
              </div>

              <div className="stat">
                <strong>Full Stack</strong>
                <span>Learning & Building</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-kicker">02 / TOOLKIT</div>

          <h2 className="section-title">
            Skills & <span>technologies</span>
          </h2>

          <div className="skills-grid">
            {skills.map(([group, ...items]) => (
              <div className="skill-card" key={group}>
                <h3>{group}</h3>

                <div className="skill-tags">
                  {items.map(item => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-kicker">03 / SELECTED WORK</div>

          <div className="section-heading-row">
            <h2>
              Projects with <span>purpose.</span>
            </h2>

            <p className="muted">
              A few things I've worked on and learned from.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map(project => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-type">{project.type}</span>
                  <ArrowUpRight className="project-arrow" />
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech.map(t => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <div className="project-audio">
                  <span>
                    <Volume2 size={16} /> Project audio
                  </span>

                  <AudioButton
                    text={project.description}
                    label={`${project.title} explanation`}
                    id={project.number}
                    activeId={activeId}
                    setActiveId={setActiveId}
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-kicker">04 / JOURNEY</div>

          <h2 className="section-title">
            Education & <span>experience</span>
          </h2>

          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-dot"></span>
              <div>
                <span className="timeline-date">
                  AUGUST – DECEMBER 2026
                </span>
                <h3>Python Full Stack Developer Intern</h3>
                <p>Knovista Technologies Pvt. Ltd. · Remote</p>
                <small>
                  Practical exposure to Python, frontend development, Django
                  and database integration.
                </small>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-dot"></span>
              <div>
                <span className="timeline-date">2024 – 2026</span>
                <h3>Master of Computer Applications (MCA)</h3>
                <p>Dr. John Matthai Centre · University of Calicut</p>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-dot"></span>
              <div>
                <span className="timeline-date">2021 – 2024</span>
                <h3>Bachelor of Computer Applications (BCA)</h3>
                <p>St. Mary's Autonomous College, Thrissur</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="section-kicker">05 / LET'S CONNECT</div>

          <h2>
            Have an idea?
            <br />
            <span>Let's build it.</span>
          </h2>

          <p>
            I'm excited to learn, collaborate and begin my journey as a
            developer.
          </p>

          <a
            className="primary-btn"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`}
            target="_blank"
            rel="noreferrer"
          >
            Say hello <ArrowUpRight size={17} />
          </a>

          <div className="contact-links">
            <a href={`mailto:${EMAIL}`}>
              <Mail size={16} />
              {EMAIL}
            </a>

            <a href={GITHUB} target="_blank" rel="noreferrer">
              <Code2 size={16} />
              GitHub
            </a>

            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              <Globe size={16} />
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">
          <span className="brand-mark">D</span> devika
          <span className="brand-dot">.</span>
        </a>

        <span>Designed & built with curiosity · © 2026 Devika PS</span>

        <button className="stop-audio" onClick={stopAll}>
          Stop audio
        </button>
      </footer>
    </div>
  );
}
