// Central place for all portfolio content.
// Edit this file to update your info without touching component code.

export const profile = {
  name: "Prateek Bansal",
  title: "Full-Stack Web Developer",
  location: "Greater Noida, India",
  email: "prateekbansalxc@gmail.com",
  phone: "+91 98709 32411",
  linkedin: "https://www.linkedin.com/in/prateek-bansal-7342292a8/",
  github: "https://github.com/PrateekGG",
  resumeUrl: "/Prateek_Bansal_Resume.pdf", // drop your resume PDF in client/public and update this
  tagline:
    "I build fast, responsive, full-stack web applications — from polished UIs to the APIs and databases behind them.",
};

export const about = {
  summary:
    "A full-stack web developer and B.Tech (AI/ML) candidate with real-world experience creating highly scalable applications for production environments. Proficient in React/Next.js, TypeScript, Tailwind CSS, and Node.js. I've built a documentation and knowledge management platform and a gas agency management portal as freelance projects — focusing on responsiveness, reusable components, optimized search, and analytics. Strong background in Python, Pandas, and SQL.",
  education: {
    school: "Galgotia's College of Engineering and Technology",
    degree:
      "B.Tech, Computer Science & Engineering (Artificial Intelligence and Machine Learning)",
    location: "Greater Noida, India",
    period: "Sep 2023 — Jun 2027",
    coursework: [
      "Data Structures & Algorithms",
      "Machine Learning",
      "Deep Learning",
      "Database Management Systems",
    ],
  },
  certifications: [
    {
      name: "Dynamic Programming",
      issuer: "Galgotia's College of Engineering and Technology",
      date: "November 2025",
    },
  ],
};

export const skillGroups = [
  {
    label: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Java", "C++", "SQL", "HTML", "CSS"],
  },
  {
    label: "Frameworks & Libraries",
    skills: ["React.js", "Next.js", "Node.js", "Tailwind CSS"],
  },
  {
    label: "Data & Tools",
    skills: ["MongoDB", "Database Management Systems", "NumPy", "Pandas", "Git", "GitHub"],
  },
];

export const projects = [
  {
    title: "Raiden Docs",
    period: "May 2026 — Present",
    description:
      "A scalable documentation and knowledge management platform for creating, organizing, and managing knowledge resources with an intuitive UI. Built dynamic navigation, responsive layouts, reusable components, analytics dashboards for document engagement, and efficient search for faster information retrieval.",
    tech: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    liveUrl: "https://docs-raidenbot-xyz.vercel.app/docs",
    repoUrl: "",
    images: ["/images/projects/raiden-docs-1.png", "/images/projects/raiden-docs-2.png"],
  },
  {
    title: "Gas Agency Management System",
    period: "Sep 2025 — Jan 2026",
    description:
      "A full-stack web application to digitize and streamline gas agency operations — customer records, booking management, and administrative workflows. Implemented secure backend functionality for customer information and service requests, with a scalable, reusable-component architecture and optimized database interactions.",
    tech: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    liveUrl: "",
    repoUrl: "",
    images: ["/images/projects/gas-agency-1.png", "/images/projects/gas-agency-2.png"],
  },
];

export const experience = [
  {
    role: "Freelance Web Developer",
    project: "Raiden Docs — Documentation & Knowledge Management Platform",
    period: "May 2026 — Present",
    location: "Greater Noida, India",
  },
  {
    role: "Freelance Web Developer",
    project: "Gas Agency Management System — Full Stack Web Application",
    period: "Sep 2025 — Jan 2026",
    location: "Greater Noida, India",
  },
];
