import {
  SiCss,
  SiDocker,
  SiExpress,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiServerless,
  SiTailwindcss
} from "react-icons/si";

export const navLinks = ["about", "skills", "projects", "experience", "education", "github", "contact"];

export const profile = {
  name: "Ramlal Kumawat",
  brand: "RAMLAL.DEV",
  role: "Full Stack Developer",
  location: "Jaipur, Rajasthan, India",
  email: "ramlalkumawat2001@gmail.com",
  phone: "+91 6375983593",
  githubUrl: "https://github.com/ramlalkumawat",
  githubUsername: "ramlalkumawat",
  linkedinUrl: "https://www.linkedin.com/in/ramlal-kumawat-b5a3161a0",
  resumeUrl: "/ramlal-kumawat-resume.docx",
  photoUrl: "/profile-photo-placeholder.svg",
  yearsExperience: "3+",
  coreStack: "MERN",
  heroTyped: [
    "Building scalable MERN web applications for production.",
    "Designing responsive React interfaces with strong UX clarity.",
    "Creating secure APIs with Node.js, Express.js, and MongoDB."
  ]
};

export const skills = [
  ["HTML5", "Frontend", SiHtml5, "text-orange-500"],
  ["CSS3", "Frontend", SiCss, "text-blue-500"],
  ["JavaScript (ES6+)", "Language", SiJavascript, "text-yellow-500"],
  ["React.js", "Frontend", SiReact, "text-sky-500"],
  ["Tailwind CSS", "Styling", SiTailwindcss, "text-cyan-500"],
  ["Node.js", "Backend", SiNodedotjs, "text-lime-500"],
  ["Express.js", "Backend", SiExpress, "text-slate-700 dark:text-slate-200"],
  ["MongoDB", "Database", SiMongodb, "text-emerald-500"],
  ["Docker", "DevOps", SiDocker, "text-blue-400"],
  ["AWS EC2", "Deployment", SiServerless, "text-yellow-600"],
  ["Git & GitHub", "Version Control", SiGit, "text-orange-600"],
  ["Postman", "API Testing", SiPostman, "text-orange-500"]
];

export const projects = [
  {
    title: "Trimly",
    subtitle: "Salon Booking Platform (MERN Stack)",
    desc: "Full-stack booking platform with user, provider, and admin workflows. Includes JWT authentication, dashboard management, API-driven scheduling, and slot-level booking validation to prevent duplicate appointments.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT"],
    github: "https://github.com/ramlalkumawat/trimly",
    liveLinks: [
      ["User App", "https://trimly-user.vercel.app/"],
      ["Provider App", "https://trimly-provider.vercel.app/"],
      ["Admin Panel", "https://trimly-admin.vercel.app/"]
    ],
    gradient: "from-sky-400/20 via-blue-400/10 to-indigo-500/20"
  }
];

export const experience = [
  [
    "Software Developer (Full Stack)",
    "Multiplexer Solution Private Limited",
    "March 2022 - December 2025",
    "Built and maintained scalable MERN applications, delivered reusable React components, developed RESTful APIs with Node.js/Express.js, integrated MongoDB with Mongoose, implemented JWT authentication, and improved overall performance through debugging and optimization."
  ]
];

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  stream: "Electronics Instrumentation & Control Engineering",
  college: "Government Engineering College Ajmer",
  graduated: "2022",
  cgpa: "7.75"
};

export const quickPoints = [
  "3+ years of full stack experience with production-ready MERN applications.",
  "Strong frontend development with responsive React.js and Tailwind CSS interfaces.",
  "Backend API design with Node.js, Express.js, JWT authentication, and MongoDB.",
  "Deployment and tooling experience with Docker, AWS EC2, Vercel, Render, and Git."
];
