// Static resume content for Ganesh Maurya
export const PROFILE = {
  name: "Ganesh Maurya",
  firstName: "Ganesh",
  lastName: "Maurya",
  title: "Full-Stack Developer & AI Builder",
  tagline: "I ship full-stack apps and AI tools that real users touch.",
  location: "Jabalpur, Madhya Pradesh, India",
  email: "samratganeshmaurya194@gmail.com",
  phone: "+91 8305469784",
  graduating: "B.Tech CS · Graduating June 2026",
  bio: `Final-year B.Tech Computer Engineering student with hands-on experience building
production-grade full-stack applications. I've delivered responsive websites during
internships and built solo projects — including a mobile-first Gram Panchayat Portal
and an AI-powered Gmail automation tool using the Anthropic Claude API. I recently
completed the entire Anthropic certification track to deepen my craft in building with
LLMs. I'm comfortable picking up existing codebases, writing maintainable code, and
shipping features users actually feel.`,
  available: "Open to Full-Stack & AI Engineer internship roles",
};

export const STATS = [
  { label: "Years Coding", value: "4+" },
  { label: "Internships", value: "2" },
  { label: "Live Projects", value: "3" },
  { label: "Certifications", value: "11+" },
];

export const SKILLS = [
  {
    group: "languages",
    title: "Languages",
    items: ["JavaScript (ES6+)", "Node.js", "Python", "C++", "SQL"],
  },
  {
    group: "frontend",
    title: "Frontend",
    items: ["HTML5", "CSS3", "Responsive Design", "DOM Manipulation", "EJS"],
  },
  {
    group: "backend",
    title: "Backend & DB",
    items: ["Node.js", "Express", "REST APIs", "MySQL", "MongoDB", "Redis"],
  },
  {
    group: "ai",
    title: "AI & Integrations",
    items: ["Anthropic Claude API", "Prompt Engineering", "Zapier", "API Integration"],
  },
  {
    group: "tools",
    title: "Tools & DevOps",
    items: ["Git", "GitHub", "VS Code", "Neo4j", "Postman"],
  },
  {
    group: "other",
    title: "Other",
    items: ["Performance Optimization", "SEO Basics", "Cybersecurity Fundamentals"],
  },
];

export const EXPERIENCE = [
  {
    company: "Bluestock Fintech",
    role: "Software Development Engineer Intern",
    period: "Oct 2025 — Nov 2025",
    type: "Remote · Agile Team",
    bullets: [
      "Contributed to a production-level full-stack fintech application — reading, understanding, and extending an existing codebase.",
      "Implemented frontend and backend features following production code standards; collaborated cross-functionally on delivery.",
      "Gained direct exposure to deployment workflows, code-review practices, and real-user impact cycles.",
    ],
  },
  {
    company: "Right Path Education Hub Pvt. Ltd.",
    role: "Web Developer Intern",
    period: "Sep 2024 — Nov 2024",
    type: "On-site · End-to-end Delivery",
    bullets: [
      "Designed and built a fully responsive website from scratch using HTML5, CSS3, and JavaScript — mobile experience and clean UI were primary goals.",
      "Optimized MySQL database schema design, improving data retrieval performance.",
      "Integrated third-party tools and APIs; maintained code quality via best practices and team collaboration.",
      "Delivered the complete project within deadline — earned formal completion certificate.",
    ],
  },
];

export const PROJECTS = [
  {
    id: "gmail-ai",
    name: "AI Gmail Auto-Responder",
    year: "2025",
    tagline: "Context-aware Gmail replies powered by the Anthropic Claude API.",
    description:
      "End-to-end email automation tool integrating the Anthropic Claude API with Gmail via Zapier — processes incoming emails and generates context-aware replies automatically. Designed API request/response handling, prompt engineering logic, and production-grade error handling.",
    stack: ["Claude API", "JavaScript", "Zapier", "Gmail API"],
    highlight: true,
    image:
      "https://static.prod-images.emergentagent.com/jobs/626ee57e-2acc-41a4-a596-e2eb0eab6e10/images/1cc48856febd76fd7ac7f50608b710fd8dd8aa62ce46fca4822b30e675ca02c2.png",
    link: "https://github.com/samratganeshmaurya194",
  },
  {
    id: "gram-panchayat",
    name: "Gram Panchayat Portal",
    year: "2025",
    tagline: "Mobile-first village governance & active-works portal.",
    description:
      "A mobile-first single-page web application with village governance data, active works tracking, event management, and governance law references. Focused on responsive UI, fast load times, and user-centric workflows — shipped as a standalone deployment on GitHub Pages.",
    stack: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    image:
      "https://static.prod-images.emergentagent.com/jobs/626ee57e-2acc-41a4-a596-e2eb0eab6e10/images/1b819e074ef27be1686ac19778afe0da17386843cccaa73f8bfd1016ccdd8ebd.png",
    link: "https://samratganeshmaurya194.github.io/",
  },
  {
    id: "vibe-coding",
    name: "Full-Stack Web App (Vive Coding 2025)",
    year: "2025",
    tagline: "Hackathon build — responsive frontend + database-driven backend.",
    description:
      "Built at Vive Coding 2025 — responsive frontend with a database-driven backend, clean UI design, and real-world feature implementation under time constraints.",
    stack: ["JavaScript", "MySQL", "REST APIs", "Node.js"],
    image:
      "https://images.unsplash.com/photo-1759661881353-5b9cc55e1cf4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxhYnN0cmFjdCUyMGNvZGUlMjBkaWdpdGFsJTIwbmV0d29yayUyMGRhcmt8ZW58MHx8fHwxNzc4MzQzNjk4fDA&ixlib=rb-4.1.0&q=85",
    link: "#",
  },
];

export const ANTHROPIC_CERTS = [
  {
    name: "Claude with the Anthropic API",
    issuer: "Anthropic",
    track: "Developer",
    note: "Master the Claude API surface, request structure, and best practices.",
  },
  {
    name: "Prompt Engineering with Claude",
    issuer: "Anthropic",
    track: "Developer",
    note: "Production prompting patterns, chains, evals, and reliability.",
  },
  {
    name: "Real-World Prompting",
    issuer: "Anthropic",
    track: "Developer",
    note: "Applied prompting for messy, real-world workflows and data.",
  },
  {
    name: "Building with Claude Code",
    issuer: "Anthropic",
    track: "Developer",
    note: "Agentic coding workflows, tool use, and shipping with Claude.",
  },
  {
    name: "Building MCP Servers",
    issuer: "Anthropic",
    track: "Developer",
    note: "Model Context Protocol servers — extending Claude with custom tools.",
  },
  {
    name: "AI Fluency: Framework for AI Collaboration",
    issuer: "Anthropic",
    track: "AI Fluency",
    note: "Cross-functional framework for collaborating effectively with AI.",
  },
];

export const OTHER_CERTS = [
  { name: "Neo4j Certified Professional", issuer: "GraphAcademy", date: "Jul 2025" },
  { name: "Cisco Networking — Advanced Learner (84/100)", issuer: "Cisco Networking Academy", date: "Dec 2025" },
  { name: "Google Cybersecurity Specialization", issuer: "Google · Coursera", date: "Jan 2024" },
  { name: "Machine Learning (Supervised, Unsupervised, DL, NLP)", issuer: "Udemy", date: "Oct 2024" },
  { name: "IBM SkillsBuild Cybersecurity Foundation", issuer: "IBM", date: "Oct 2024" },
];

export const EDUCATION = {
  degree: "B.Tech — Computer Engineering",
  institute: "Shri Ram Institute of Technology, Jabalpur (RGPV)",
  period: "Sep 2022 — Jun 2026",
  gpa: "7.35 / 10",
};

export const SOCIALS = [
  { label: "Email", href: "mailto:samratganeshmaurya194@gmail.com", value: "samratganeshmaurya194@gmail.com" },
  { label: "Phone", href: "tel:+918305469784", value: "+91 8305469784" },
  { label: "GitHub", href: "https://github.com/samratganeshmaurya194", value: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ganesh-maurya-samrat", value: "linkedin" },
  { label: "Resume", href: "/resume.pdf", value: "resume" },
];

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];
