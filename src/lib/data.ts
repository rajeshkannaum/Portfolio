/**
 * All portfolio content lives here, so it can be edited without touching components.
 * Everything below comes from the previous portfolio and the resume brief.
 * Optional fields (screenshot, liveUrl, repoUrl, contributions) are left empty
 * where no real information exists yet: fill them in and the UI picks them up.
 */
import type { StaticImageData } from "next/image";

export const profile = {
  shortName: "Rajesh",
  fullName: "RajeshKanna U M",
  role: "Full Stack Developer",
  currentTitle: "Junior Software Developer",
  company: "Novalution Tech Private Ltd",
  location: "Tamil Nadu, India",
  email: "ramraj122004@gmail.com",
  phone: "+91 93457 95523",
  phoneHref: "tel:+919345795523",
  linkedin: "https://www.linkedin.com/in/rajeshkanna-u-m/",
  linkedinHandle: "rajeshkanna-u-m",
  github: "https://github.com/rajeshkannaum",
  githubHandle: "rajeshkannaum",
  resume: "/RAJESHKANNA U M  RESUME.pdf",
  /** Shown as a status pill in the hero. Edit or set to "" to hide it. */
  availability: "Open to new opportunities",
  intro:
    "I build fast, reliable web applications end to end, from database design and REST APIs in Laravel and PHP to responsive interfaces in React and Next.js.",
};

export const about = {
  lead: "I enjoy turning real requirements into clean, maintainable software that people can depend on.",
  body: [
    "I work as a Junior Software Developer at Novalution Tech Private Ltd, where I develop and improve business web applications across the frontend, backend, database and maintenance work.",
    "My foundation is a B.Tech in Artificial Intelligence and Data Science, followed by hands-on internships in full-stack and front-end development. Day to day that means debugging, database design, API integration and collaborative development with Git.",
  ],
  interests: [
    "Scalable web applications",
    "Admin dashboards & CRUD systems",
    "Database design",
    "API integration",
    "Performance & bug fixing",
    "Responsive, accessible UI",
  ],
  principles: [
    { title: "Build reliable solutions", text: "Turn clear requirements into software that solves a real need." },
    { title: "Write maintainable code", text: "Keep implementation structured, readable and easy to improve." },
    { title: "Improve continuously", text: "Use testing and feedback to make each release more dependable." },
  ],
};

export const stats = [
  { value: 6, suffix: "", label: "Projects built" },
  { value: 2, suffix: "", label: "Internships completed" },
  { value: 10, suffix: "+", label: "Technologies used" },
  { value: 1, suffix: "+", label: "Year of hands-on development" },
];

export type SkillIcon = { kind: "brand"; slug: string } | { kind: "lucide"; name: "code" | "api" };

export type Skill = { name: string; icon: SkillIcon };

export const skillGroups: { title: string; caption: string; skills: Skill[] }[] = [
  {
    title: "Frontend",
    caption: "Interfaces people enjoy using",
    skills: [
      { name: "HTML", icon: { kind: "brand", slug: "html5" } },
      { name: "CSS", icon: { kind: "brand", slug: "css" } },
      { name: "JavaScript", icon: { kind: "brand", slug: "javascript" } },
      { name: "React", icon: { kind: "brand", slug: "react" } },
      { name: "Next.js", icon: { kind: "brand", slug: "nextdotjs" } },
      { name: "Tailwind CSS", icon: { kind: "brand", slug: "tailwindcss" } },
    ],
  },
  {
    title: "Backend",
    caption: "Logic, APIs and business rules",
    skills: [
      { name: "PHP", icon: { kind: "brand", slug: "php" } },
      { name: "Laravel", icon: { kind: "brand", slug: "laravel" } },
      { name: "REST APIs", icon: { kind: "lucide", name: "api" } },
    ],
  },
  {
    title: "Database",
    caption: "Data that stays fast and consistent",
    skills: [
      { name: "PostgreSQL", icon: { kind: "brand", slug: "postgresql" } },
      { name: "MySQL", icon: { kind: "brand", slug: "mysql" } },
      { name: "Redis", icon: { kind: "brand", slug: "redis" } },
    ],
  },
  {
    title: "Tools",
    caption: "How the work gets shipped",
    skills: [
      { name: "Git", icon: { kind: "brand", slug: "git" } },
      { name: "GitHub", icon: { kind: "brand", slug: "github" } },
      { name: "Docker", icon: { kind: "brand", slug: "docker" } },
      { name: "Postman", icon: { kind: "brand", slug: "postman" } },
      { name: "VS Code", icon: { kind: "lucide", name: "code" } },
    ],
  },
];

/** From the earlier portfolio, kept so nothing is lost. */
export const alsoWorkedWith = ["Java", "MongoDB", "Node.js", "Express.js", "XAMPP"];

export type Project = {
  title: string;
  category: string;
  description: string;
  tech: string[];
  /** Add real bullet points here; the section is hidden while empty. */
  contributions?: string[];
  /** Import a real screenshot and set it here; a designed cover is shown until then. */
  screenshot?: StaticImageData;
  liveUrl?: string;
  repoUrl?: string;
  /** Which animated system visual to draw when there is no screenshot. */
  visual: "realestate" | "construction" | "agri" | "ppe" | "iot" | "portfolio";
  /** How the system works, step by step, using its real stack. */
  flow: string[];
};

export const projects: Project[] = [
  {
    title: "Real Estate Management Platform",
    category: "Professional project",
    description:
      "A large-scale real estate web application for managing properties and real estate projects, with frontend modules in React.js and Next.js and backend modules and REST APIs in PHP and Laravel.",
    tech: ["React.js", "Next.js", "JavaScript", "PHP", "Laravel", "Redis", "Firebase", "AWS", "Docker", "Nginx"],
    contributions: [
      "Developed and maintained frontend modules using React.js, Next.js, JavaScript, HTML and CSS",
      "Worked on backend modules and REST API integration using PHP and Laravel",
      "Implemented and maintained property-related features and data management",
      "Debugging, performance improvements and maintenance across modules",
    ],
    visual: "realestate",
    flow: ["Next.js frontend", "Laravel REST API", "Redis + Firebase", "AWS, Docker, Nginx"],
  },
  {
    title: "Construction Management Platform",
    category: "Professional project",
    description:
      "A rebuilt company web application with an admin panel to manage and maintain the company's construction projects, built to business requirements.",
    tech: ["PHP", "Laravel", "MySQL", "React.js", "JavaScript", "HTML", "CSS", "Git/GitHub"],
    contributions: [
      "Reconstructed and developed the web application from business requirements",
      "Built the admin panel for adding, updating and managing project information",
      "Implemented application security and access control for company and project data",
      "Debugging, maintenance and improvements for smooth day-to-day use",
    ],
    visual: "construction",
    flow: ["Admin panel", "Access control", "Laravel + PHP", "MySQL"],
  },
  {
    title: "Agri Ferti Advisor",
    category: "Full-stack platform",
    description:
      "A full-stack agricultural advisory platform that provides fertilizer recommendations and helps users access crop-related information through a responsive interface.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript"],
    visual: "agri",
    flow: ["React.js interface", "Express.js API", "MongoDB data"],
    repoUrl: "https://github.com/rajeshkannaum?tab=repositories",
  },
  {
    title: "AI PPE Monitoring System",
    category: "Computer vision",
    description:
      "An AI-powered workplace-safety system that monitors live video to detect helmets and safety vests and support PPE compliance.",
    tech: ["YOLO-NAS", "Streamlit", "OpenCV"],
    visual: "ppe",
    flow: ["OpenCV video feed", "YOLO-NAS detection", "Streamlit dashboard"],
    repoUrl: "https://github.com/rajeshkannaum?tab=repositories",
  },
  {
    title: "IoT Smart Accident Alert System",
    category: "IoT & embedded",
    description:
      "A connected vehicle-safety system that detects accidents and sends real-time location alerts to emergency contacts for faster response.",
    tech: ["Arduino / ESP32", "Vibration sensor", "GPS", "GSM"],
    visual: "iot",
    flow: ["Vibration sensor", "ESP32", "GPS location", "GSM alert"],
    repoUrl: "https://github.com/rajeshkannaum?tab=repositories",
  },
  {
    title: "Professional Portfolio Website",
    category: "Web experience",
    description:
      "A responsive personal portfolio designed to present professional experience, technical skills, projects, credentials and contact information clearly.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Three.js"],
    visual: "portfolio",
    flow: ["Next.js + TypeScript", "GSAP + Three.js", "GitHub Pages"],
    repoUrl: "https://github.com/rajeshkannaum/Portfolio",
  },
];

export type JourneyItem = {
  kind: "work" | "education";
  title: string;
  place: string;
  period: string;
  /** Short label shown large while the entry is in view. */
  year: string;
  current?: boolean;
  summary: string;
  points?: string[];
};

export const journey: JourneyItem[] = [
  {
    kind: "work",
    title: "Junior Software Developer",
    place: "Novalution Tech Private Ltd",
    period: "Current",
    year: "Now",
    current: true,
    summary:
      "Developing and improving business web applications across frontend, backend, database and maintenance workflows.",
    points: [
      "Developed PHP and MySQL web applications",
      "Designed responsive user interfaces",
      "Built CRUD modules and admin dashboards",
      "Integrated databases and REST APIs",
      "Fixed bugs and improved application performance",
      "Used Git for version control",
    ],
  },
  {
    kind: "work",
    title: "Full-Stack Developer Intern",
    place: "TAP Academy",
    period: "Jan – Jul 2026",
    year: "2026",
    summary:
      "Designed and implemented full-stack applications using Java, HTML, CSS, JavaScript and React, with practical work across REST APIs, SQL databases and responsive interfaces.",
  },
  {
    kind: "education",
    title: "B.Tech, Artificial Intelligence and Data Science",
    place: "Nandha Engineering College",
    period: "2022 – 2026",
    year: "2022–26",
    summary: "Completed May 2026 with a CGPA of 7.8.",
  },
  {
    kind: "work",
    title: "Front-End Development Intern",
    place: "Nxtlogic Software Solutions",
    period: "Jan 2025",
    year: "2025",
    summary:
      "Designed responsive web interfaces using HTML, CSS, JavaScript and React, integrated RESTful APIs, and focused on accessible UI/UX and cross-browser compatibility.",
  },
];

export const certifications: { title: string; issuer?: string; year?: string }[] = [
  { title: "Java Full Stack Development", issuer: "TAP Academy", year: "2026" },
  { title: "Foundations of Data Science", issuer: "Infosys Springboard" },
  { title: "Cloud Computing", issuer: "NPTEL" },
  { title: "Foundations in Generative AI" },
  { title: "Ethical Considerations for Generative AI" },
];

export const services = [
  "Responsive website development",
  "Admin dashboard development",
  "Database design",
  "Full-stack web development",
  "Bug fixing & application maintenance",
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Stack" },
  { href: "#work", label: "Work" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];
