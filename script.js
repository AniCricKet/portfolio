// =============================
// EDIT YOUR PORTFOLIO HERE.
// =============================
const skills = [
  { title: "Data Science", description: "Statistics, analysis, modeling, and data-driven problem solving.", tags: ["Python", "Statistics", "Pandas", "Time Series", "Data Visualization"] },
  { title: "Software", description: "Full-stack applications and APIs from front end to back end.", tags: ["JavaScript", "React", "Node.js", "Flask", "Spring Boot", "SQL"] },
  { title: "Cloud & DevOps", description: "Deploying and maintaining practical applications and infrastructure.", tags: ["AWS", "EC2", "Docker", "Git", "GitHub"] },
  { title: "Sports Analytics", description: "Applying data science to performance, strategy, and fan-facing questions.", tags: ["Cricket", "Soccer", "Sports Data", "Analytics"] }
];

const experience = [
  {
    role: "Graphic Designer / Web Developer",
    company: "Fimmtech",
    date: "Jun 2024 — Sep 2024",
    description: "Developed interactive web applications using HTML and Three.js, including plastic-moulding simulations and visualizations that improved the user experience around 3D models."
  },
  {
    role: "Content Creator",
    company: "Nighthawk Coding Society",
    date: "Jun 2024 — Aug 2024",
    description: "Contributed to Nighthawk Pages 3.0, creating and optimizing educational resources built around Jupyter Notebooks for computer science and software engineering courses."
  },
  {
    role: "Chapter Head & Youth Ambassador",
    company: "Akshaya Patra Foundation",
    date: "Jul 2020 — Present",
    description: "Lead youth volunteers and fundraising initiatives in San Diego, helping organize events, recruit members, create promotional materials, and raise funds supporting school meals."
  }
];

const projects = [
  {
    name: "Jobify",
    description: "A career platform built with a team at Del Norte High School to help students discover internships and help employers manage student opportunities.",
    tags: ["Java", "Spring Boot", "AWS", "React"],
    github: "https://github.com/AniCricKet",
    demo: ""
  },
  {
    name: "Zero Degree Lab / PACT",
    description: "A software project focused on building practical tools and an accessible user experience while strengthening full-stack development skills.",
    tags: ["React", "Node.js", "Python", "SQL"],
    github: "https://github.com/AniCricKet",
    demo: ""
  },
  {
    name: "Nighthawk Pages 3.0",
    description: "Educational web resources integrating Jupyter Notebooks to support AP Computer Science and software engineering instruction.",
    tags: ["Jupyter", "GitHub Pages", "Python", "Education"],
    github: "https://nighthawkcoders.github.io/teacher_portfolio/",
    demo: "https://nighthawkcoders.github.io/teacher_portfolio/"
  },
  {
    name: "Sports Analytics",
    description: "A growing collection of projects exploring sports data, statistics, performance, and decision-making through code and visualization.",
    tags: ["Python", "Statistics", "Sports Data", "Analytics"],
    github: "https://github.com/AniCricKet",
    demo: ""
  }
];

const render = (id, html) => document.getElementById(id).innerHTML = html;

render("skillsGrid", skills.map((s, i) => `
  <article class="skill-card">
    <span class="project-number">0${i + 1}</span>
    <h3>${s.title}</h3>
    <p>${s.description}</p>
    <div class="skill-tags">${s.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
  </article>
`).join(""));

render("experienceList", experience.map((e, i) => `
  <article class="timeline-item">
    <div class="timeline-top">
      <div><h3>${e.role}</h3><div class="company">${e.company}</div></div>
      <div class="date">${e.date}</div>
    </div>
    <p>${e.description}</p>
  </article>
`).join(""));

render("projectGrid", projects.map((p, i) => `
  <article class="project-card">
    <span class="project-number">PROJECT ${String(i + 1).padStart(2, "0")}</span>
    <h3>${p.name}</h3>
    <p>${p.description}</p>
    <div class="skill-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
    <div class="project-links">
      ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noreferrer">Live demo ↗</a>` : ""}
      <a href="${p.github}" target="_blank" rel="noreferrer">GitHub ↗</a>
    </div>
  </article>
`).join(""));

document.getElementById("year").textContent = new Date().getFullYear();
