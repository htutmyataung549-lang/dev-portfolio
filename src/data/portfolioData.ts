import { icons } from "lucide-react";
import {
  siNextdotjs,
  siReact,
  siPhpbb,
  siLaravel,
  siMinio,
  siNodedotjs,
  siTypescript,
  siJavascript,
  siPython,
  siNestjs,
  siSpringboot,
  siPostgresql,
  siMongodb,
  siDocker,
  siGit,
  siKubernetes,
  siJenkins,
  siTailwindcss,
  siLinux,
  siReactivex,
} from "simple-icons";

export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  category: string;
}

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  badgeColor: string;
  skills: string[];
  credentialUrl?: string;
  image?: string;
}

export interface SkillItem {
  name: string;
  icon: {
    title: string;
    hex: string;
    path: string;
  };
}

export const PERSONAL_INFO = {
  name: "Htut Myat Aung",
  role: "Full Stack Developer",
  tagline:
    "I build modern web applications with Next.js, React, Node.js, and Java Spring Boot, while expanding my skills in mobile application development with React Native and Expo.",
  email: "htutmyataung549@gmail.com",
  github: "https://github.com/htutmyataung549-lang",
  linkedin: "https://linkedin.com",
  telegram: "https://t.me",
  resumeUrl: "/certificates/Htut Myat Aung (FullStack Developer).pdf",
};

export const skills = [
  { name: "Next.js", icon: siNextdotjs },
  { name: "React", icon: siReact },
  { name: "React Native", icon: siReact },
  { name: "Node.js", icon: siNodedotjs },
  { name: "TypeScript", icon: siTypescript },
  { name: "JavaScript", icon: siJavascript },
  { name: "PHP", icon: siPhpbb },
  { name: "Laravel", icon: siLaravel },
  { name: "MinIO", icon: siMinio },
  { name: "Python", icon: siPython },
  { name: "NestJS", icon: siNestjs },
  { name: "Spring Boot", icon: siSpringboot },
  { name: "PostgreSQL", icon: siPostgresql },
  { name: "MongoDB", icon: siMongodb },
  { name: "Docker", icon: siDocker },
  { name: "Git", icon: siGit },
  // { name: "Kubernetes", icon: siKubernetes },
  // { name: "Jenkins", icon: siJenkins },
  { name: "Tailwind CSS", icon: siTailwindcss },
  { name: "Linux", icon: siLinux },
].filter((skill) => skill.icon != null);

export const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: "CHID Blacklist Portal Management",
    description:
      "Enterprise blacklist management system with RBAC, audit logs, Excel import/export, automated cron jobs, and email notifications.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "MinIO", "Docker"],
    category: "Enterprise",
    // live: "https://portfolio-website-mauve-ten-c541pc6cq0.vercel.app/",
  },
  {
    id: 2,
    title: "Bookings Management System (CS50x Final)",
    description:
      "Full-stack booking and reservation platform with RESTful backend APIs and responsive dashboard.",
    tech: ["Java Spring Boot", "Next.js", "PostgreSQL", "Tailwind CSS"],
    live: "https://bookings-management-system-frontend.vercel.app/",
    category: "Full Stack",
  },
  {
    id: 3,
    title: "Flask Puzzle Web App",
    description:
      "Interactive browser-based puzzle game built with Python Flask and deployed on Vercel.",
    tech: ["Python", "Flask", "HTML/CSS", "Vercel"],
    live: "https://flask-puzzle-app.vercel.app/login",
    category: "Web App",
  },
  {
    id: 9,
    title: "E-Commerce Web Application",
    description:
      "Shopping application with product listings, cart functionality and responsive UI.",
    category: "Frontend",
    tech: ["React", "PrimeReact", "Tailwind CSS"],
    live: "https://ecommence-navy.vercel.app/",
  },
  {
    id: 4,
    title: "Delivery COD Portal",
    description:
      "Cash-on-delivery logistics management system with role-based dashboards, parcel tracking, and audit logs.",
    tech: ["Next.js", "PrimeReact", "Prisma", "TypeScript"],
    category: "Enterprise",
  },
  {
    id: 5,
    title: "Interactive Quiz App",
    description:
      "Interactive quiz application with real-time score tracking and answer feedback.",
    category: "Frontend",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://clinquant-gumption-56ed31.netlify.app/",
  },
  {
    id: 6,
    title: "Recipe Finder App",
    description:
      "Recipe discovery application using asynchronous API requests and keyword-based search.",
    category: "Frontend",
    tech: ["HTML", "CSS", "JavaScript", "Fetch API"],
    live: "https://creative-dodol-b6bd87.netlify.app/",
  },

  {
    id: 7,
    title: "Cinematic Movie Hub",
    description:
      "Responsive movie discovery interface with interactive content and filtering.",
    category: "Frontend",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://deluxe-liger-9bc2a0.netlify.app/",
  },
  {
    id: 8,
    title: "Service Pro Steel",
    description:
      "Business website for steel services with responsive layouts and service listings.",
    category: "Frontend",
    tech: ["React", "Vite", "Tailwind CSS"],
    live: "https://service-pro-steel.vercel.app/",
  },
];

export const CERTIFICATES_DATA: Certificate[] = [
  {
    id: 1,
    title: "Web Development Foundation Class",
    issuer: "Web Development Course",
    date: "Feb 2025",
    badgeColor: "from-purple-500 to-pink-500",
    skills: ["Html,Css, Tailwind , Bootstrap", "Javascript"],
    image: "/certificates/coder.png",
  },
  {
    id: 2,
    title: "Professional React & Full-Stack Web Development",
    issuer: "Web Development Bootcamp",
    date: "October 2025",
    badgeColor: "from-purple-500 to-pink-500",
    skills: ["React", "Next.js", "REST APIs", "Modern UI/UX"],
    image: "/certificates/code-lab.jpg",
  },

  {
    id: 3,
    title: "Commonwealth Bank — Software Engineering Job Simulation",
    issuer: "Forage",
    date: "December 2026",
    badgeColor: "from-purple-500 to-pink-500",
    skills: [
      "Modified an existing .NET backend and React/Redux frontend",
      "Implemented client requests and xUnit coverage for GetForUser",
      "Created a branch, pushed changes, and opened a Pull Request",
    ],
    image: "/certificates/forage.png",
  },

  {
    id: 4,
    title: "CS50's Introduction to Computer Science",
    issuer: "Harvard University (CS50x)",
    date: "August 2026",
    badgeColor: "from-red-500 to-purple-600",
    skills: ["C", "Python", "SQL", "Algorithms", "Web Development"],
    image: "/certificates/CS50x.png",
  },
  {
    id: 5,
    title: "LFS101: Introduction to Linux",
    issuer: "The Linux Foundation",
    date: "November 2026",
    badgeColor: "from-blue-500 to-cyan-500",
    skills: [
      "Linux Administration",
      "Bash",
      "System Architecture",
      "Networking",
    ],
    image: "/certificates/linux-foundation.png",
  },
  {
    id: 6,
    title: "Git for Beginners / Level 1",
    issuer: "KodeKloud",
    date: "2026",
    badgeColor: "from-orange-500 to-red-500",
    skills: ["Version Control", "Branching", "Merging", "Git Workflows"],
    image: "/certificates/git.png",
  },
  {
    id: 7,
    title: "Docker Level 1",
    issuer: "KodeKloud",
    date: "2026",
    badgeColor: "from-sky-500 to-blue-600",
    skills: [
      "Containers",
      "Dockerfile",
      "Docker Compose",
      "Volumes & Networks",
    ],
    image: "/certificates/docker.png",
  },
  {
    id: 8,
    title: "Kubernetes Level 1",
    issuer: "KodeKloud",
    date: "2026",
    badgeColor: "from-indigo-500 to-purple-600",
    skills: ["Pods", "Deployments", "Services", "Cluster Management"],
    image: "/certificates/kubernetes.png",
  },
  {
    id: 9,
    title: "Jenkins Level 1",
    issuer: "KodeKloud",
    date: "2026",
    badgeColor: "from-rose-500 to-amber-500",
    skills: ["CI/CD Pipelines", "Automated Builds", "Webhooks", "Build Agents"],
    image: "/certificates/jenkins.png",
  },
];
