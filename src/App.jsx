import { useState, useEffect } from "react";
import "./App.css";

const NAV_LINKS = ["Home", "About", "Skills", "Experience", "Projects", "Certifications", "Contact"];

const SKILLS_TECH = [
  { name: "HTML", level: 85, icon: "🌐" },
  { name: "CSS", level: 82, icon: "🎨" },
  { name: "JavaScript", level: 75, icon: "⚡" },
  { name: "Python", level: 72, icon: "🐍" },
  { name: "C++", level: 68, icon: "💻" },
  { name: "Node.js", level: 60, icon: "🟢" },
  { name: "AngularJS", level: 55, icon: "🔺" },
  { name: "OOP", level: 70, icon: "☕" },
  { name: "Game Development", level: 65, icon: "🎮" },
];

const SKILLS_SOFT = [
  { name: "Leadership", level: 92, icon: "🎯" },
  { name: "Team Management", level: 90, icon: "👥" },
  { name: "Event Management", level: 88, icon: "📅" },
  { name: "Project Management", level: 85, icon: "📊" },
  { name: "Communication", level: 88, icon: "💬" },
  { name: "Design Thinking", level: 80, icon: "💡" },
  { name: "Analytical Skills", level: 82, icon: "🔍" },
  { name: "Sports Management", level: 85, icon: "🏏" },
];

const SKILLS_TOOLS = [
  { name: "Microsoft Excel", level: 80, icon: "📗" },
  { name: "Google Sheets", level: 78, icon: "📊" },
  { name: "Video Editing", level: 70, icon: "🎬" },
  { name: "Finance Fundamentals", level: 75, icon: "💰" },
  { name: "Mathematics", level: 78, icon: "🔢" },
  { name: "Teaching", level: 80, icon: "📚" },
];

const EXPERIENCE = [
  {
    role: "Tech Convenor",
    org: "AMBIORA TechFest",
    period: "Jan 2026 – Present · 5 mos",
    icon: "🚀",
    desc: "Leading the technology vertical of AMBIORA TechFest, coordinating tech events, managing teams, and driving innovation at one of the institute's flagship festivals.",
  },
  {
    role: "Class Representative",
    org: "SVKM's NMIMS",
    period: "Jul 2025 – Present · 11 mos",
    icon: "🎓",
    desc: "Serving as the bridge between students and faculty at NMIMS, one of India's top management institutes. Organizing academic activities and representing student interests.",
  },
  {
    role: "Associate Core – Flavium",
    org: "SVKM's NMIMS",
    period: "Jan 2026 – Mar 2026 · 3 mos",
    icon: "🌟",
    desc: "Part of the core organizing team for Flavium, managing events and coordinating cross-functional teams.",
  },
  {
    role: "NMPL Core Committee",
    org: "SVKM's NMIMS",
    period: "Aug 2025 – Oct 2025 · 3 mos",
    icon: "🏆",
    desc: "Core committee member for NMPL, contributing to planning and execution of the premier league events.",
  },
  {
    role: "Core – Prarmabh (Freshers Prelude)",
    org: "SVKM's NMIMS",
    period: "Jul 2025 – Aug 2025 · 2 mos",
    icon: "🎉",
    desc: "Part of the organizing core team for the freshers' welcome event, ensuring a memorable onboarding experience.",
  },
  {
    role: "Management Intern",
    org: "Nirbhed Foundation (NGO)",
    period: "May 2025 – Jun 2025 · 2 mos",
    icon: "🤝",
    desc: "Applied management strategies to drive social impact at Nirbhed Foundation, Ghaziabad. Worked on community outreach and operational efficiency.",
  },
  {
    role: "House Captain",
    org: "Indirapuram Public School",
    period: "Sep 2022 – Sep 2023 · 1 yr 1 mo",
    icon: "🏅",
    desc: "Led the school house team, organizing inter-house competitions, managing student teams and representing the house in all academic and sports events.",
  },
  {
    role: "ATL Club Head",
    org: "Indirapuram Public School",
    period: "Jul 2021 – Feb 2022 · 8 mos",
    icon: "🔬",
    desc: "Headed the Atal Tinkering Laboratories club, guiding students through STEM innovation projects and hands-on technology workshops.",
  },
];

const PROJECTS = [
  {
    title: "Grocery to Recipe Assistant",
    desc: "An AI-powered assistant that suggests recipes based on available grocery items. Helps reduce food waste and simplify daily meal planning using Python.",
    tech: ["Python", "AI/ML", "Problem Solving"],
    icon: "🥗",
  },
  {
    title: "ATL Innovation Projects",
    desc: "Led multiple STEM innovation projects as ATL Club Head at Indirapuram Public School. Guided student teams through hardware and software challenges.",
    tech: ["Leadership", "STEM", "Hardware"],
    icon: "🔬",
  },
  {
    title: "AMBIORA TechFest Platform",
    desc: "As Tech Convenor, managed the technical infrastructure and event coordination for AMBIORA TechFest at NMIMS.",
    tech: ["Event Tech", "Management", "Coordination"],
    icon: "🚀",
  },
  {
    title: "Game Development Projects",
    desc: "Developed games using skills from WhiteHat Jr certification. Applied OOP concepts and game logic to build interactive experiences.",
    tech: ["Game Dev", "OOP", "WhiteHat Jr"],
    icon: "🎮",
  },
];

const CERTIFICATIONS = [
  {
    name: "Bloomberg Finance Fundamentals",
    issuer: "Bloomberg",
    date: "Issued May 2026",
    icon: "📈",
    color: "#1a1a2e",
  },
  {
    name: "C++",
    issuer: "Coursera",
    date: "Issued May 2025",
    icon: "💻",
    color: "#0056d2",
  },
  {
    name: "Game Developer",
    issuer: "WhiteHat Jr",
    date: "Issued Aug 2021",
    icon: "🎮",
    color: "#ff6b35",
  },
];

export default function App() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState("Tech");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [typedText, setTypedText] = useState("");

  const phrases = ["Tech Convenor @ AMBIORA", "MBAtech Student @ NMIMS", "Full Stack Developer", "Problem Solver & Leader"];

  useEffect(() => {
    let phraseIndex = 0, charIndex = 0, deleting = false;
    const type = () => {
      const current = phrases[phraseIndex];
      if (!deleting) {
        setTypedText(current.slice(0, charIndex + 1));
        charIndex++;
        if (charIndex === current.length) { deleting = true; setTimeout(type, 1200); return; }
      } else {
        setTypedText(current.slice(0, charIndex - 1));
        charIndex--;
        if (charIndex === 0) { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; }
      }
      setTimeout(type, deleting ? 60 : 100);
    };
    const t = setTimeout(type, 500);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id) => {
    setActive(id);
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const skillsMap = { Tech: SKILLS_TECH, Soft: SKILLS_SOFT, Tools: SKILLS_TOOLS };

  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-logo">VS<span className="dot">.</span></div>
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <button className={active === link ? "active" : ""} onClick={() => scrollTo(link)}>{link}</button>
            </li>
          ))}
        </ul>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "✕" : "☰"}</button>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-name">Vishwesh <span className="accent">Shukla</span></h1>
          <p className="hero-typed"><span className="typed">{typedText}</span><span className="cursor">|</span></p>
          <p className="hero-bio">A dynamic MBAtech student at NMIMS with a passion for leadership, technology, and business. Tech Convenor at AMBIORA TechFest. Always leveraging technology and management to drive real-world impact.</p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => scrollTo("Projects")}>View Projects</button>
            <button className="btn-outline" onClick={() => scrollTo("Contact")}>Contact Me</button>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/vishweshshukla95" target="_blank" rel="noreferrer" className="social-link">GitHub</a>
            <a href="https://www.linkedin.com/in/vishwesh-shukla-73ba3a27a" target="_blank" rel="noreferrer" className="social-link">LinkedIn</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="avatar-ring"><div className="avatar">VS</div></div>
          <div className="floating-badge badge1">NMIMS 🎓</div>
          <div className="floating-badge badge2">Tech Convenor 🚀</div>
          <div className="floating-badge badge3">ATL Head 🔬</div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section about">
        <h2 className="section-title">About <span className="accent">Me</span></h2>
        <div className="about-grid">
          <div className="about-text">
            <p>I'm a 3rd year MBAtech student at <strong>SVKM's Narsee Monjee Institute of Management Studies (NMIMS)</strong>, one of India's premier management institutes. I blend technology with business management to create real-world impact.</p>
            <p>Currently serving as <strong>Tech Convenor at AMBIORA TechFest</strong> and <strong>Class Representative</strong>, I've consistently taken on leadership roles that challenge me to grow. From heading the ATL Club to managing NGO operations, I thrive where innovation meets execution.</p>
            <p>Beyond academics, I'm an avid cricket player and sports enthusiast. I believe the same competitive mindset that makes a great sportsperson also makes a great professional.</p>
          </div>
          <div className="about-cards">
            {[
              { icon: "🎓", label: "Institute", val: "SVKM's NMIMS" },
              { icon: "📚", label: "Program", val: "MBAtech, 3rd Year" },
              { icon: "🚀", label: "Current Role", val: "Tech Convenor, AMBIORA" },
              { icon: "📍", label: "Location", val: "Ghaziabad, UP, India" },
              { icon: "🏏", label: "Sport", val: "Cricket Enthusiast" },
              { icon: "🌍", label: "Focus", val: "Tech + Business" },
            ].map((c) => (
              <div key={c.label} className="info-card">
                <span className="info-icon">{c.icon}</span>
                <div>
                  <p className="info-label">{c.label}</p>
                  <p className="info-val">{c.val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section skills">
        <h2 className="section-title">My <span className="accent">Skills</span></h2>
        <div className="skill-tabs">
          {["Tech", "Soft", "Tools"].map((tab) => (
            <button key={tab} className={`skill-tab ${activeSkillTab === tab ? "active" : ""}`} onClick={() => setActiveSkillTab(tab)}>
              {tab === "Tech" ? "💻 Technical" : tab === "Soft" ? "🎯 Soft Skills" : "🛠️ Tools"}
            </button>
          ))}
        </div>
        <div className="skills-grid">
          {skillsMap[activeSkillTab].map((s) => (
            <div key={s.name} className="skill-card">
              <div className="skill-top">
                <span className="skill-icon">{s.icon}</span>
                <span className="skill-name">{s.name}</span>
                <span className="skill-percent">{s.level}%</span>
              </div>
              <div className="skill-bar"><div className="skill-fill" style={{ width: `${s.level}%` }} /></div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section experience">
        <h2 className="section-title">My <span className="accent">Experience</span></h2>
        <div className="timeline">
          {EXPERIENCE.map((e, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-icon">{e.icon}</div>
              <div className="timeline-content">
                <h3 className="timeline-role">{e.role}</h3>
                <p className="timeline-org">{e.org}</p>
                <p className="timeline-period">{e.period}</p>
                <p className="timeline-desc">{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section projects">
        <h2 className="section-title">My <span className="accent">Projects</span></h2>
        <div className="projects-grid">
          {PROJECTS.map((p) => (
            <div key={p.title} className="project-card">
              <div className="project-icon">{p.icon}</div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tags">
                {p.tech.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="section certs">
        <h2 className="section-title">My <span className="accent">Certifications</span></h2>
        <div className="certs-grid">
          {CERTIFICATIONS.map((c) => (
            <div key={c.name} className="cert-card">
              <div className="cert-icon">{c.icon}</div>
              <div className="cert-info">
                <h3 className="cert-name">{c.name}</h3>
                <p className="cert-issuer">{c.issuer}</p>
                <p className="cert-date">{c.date}</p>
              </div>
              <div className="cert-badge">✅ Verified</div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <h2 className="section-title">Get In <span className="accent">Touch</span></h2>
        <div className="contact-grid">
          <div className="contact-info">
            <p>I'm open to internships, collaborations, tech projects, and exciting opportunities. Let's connect and build something great!</p>
            <div className="contact-items">
              <div className="contact-item">📍 <span>Ghaziabad, Uttar Pradesh, India</span></div>
              <div className="contact-item">🎓 <span>SVKM's NMIMS, MBAtech</span></div>
              <div className="contact-item">🔗 <a href="https://www.linkedin.com/in/vishwesh-shukla-73ba3a27a" target="_blank" rel="noreferrer">LinkedIn Profile</a></div>
              <div className="contact-item">💻 <a href="https://github.com/vishweshshukla95" target="_blank" rel="noreferrer">GitHub Profile</a></div>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            {submitted && <div className="success-msg">✅ Message sent! I'll get back to you soon.</div>}
            <input type="text" placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
            <input type="email" placeholder="Your Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
            <textarea placeholder="Your Message" rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required />
            <button type="submit" className="btn-primary">Send Message 🚀</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>Designed & Built by <span className="accent">Vishwesh Shukla</span> · NMIMS MBAtech · Future Interns 2026</p>
      </footer>
    </div>
  );
}
