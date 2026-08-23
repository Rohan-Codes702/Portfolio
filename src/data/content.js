// Portfolio content configuration for Rohan Mane.
// Every value below is sourced directly from the uploaded resume.
// Edit this file to update any text, links, or data on the portfolio.

// =============================================================================
// IDENTITY
// =============================================================================
export const FULL_NAME = "Rohan Mane";
export const TITLE = "Full-Stack Developer (MERN)";
export const SUBTITLE = "B.Tech Computer Science Engineering";
export const EMAIL = "rohanmane702@gmail.com";
export const PHONE = "+91 9673108032";
export const LOCATION = "Yadrav, Ichalkaranji, Maharashtra";
export const RESUME_URL = "/Rohan_Mane_Resume.pdf";
export const PROFILE_PHOTO = "/profile.jpg"; // Drop your photo at public/profile.jpg to replace the avatar

// Rotating role/identity strings for the hero typewriter (all resume-derived)
export const ROLE_TITLES = [
  "Full-Stack Developer (MERN)",
  "React.js · Node.js · Express.js · MongoDB",
  "500+ LeetCode Problems Solved",
  "B.Tech CSE Student",
];

export const BIO =
  "Full-Stack Developer (MERN) with hands-on experience designing and scaling 5+ full-stack " +
  "web applications using React.js, Node.js, Express.js, MongoDB, and JavaScript. Strong " +
  "foundation in DSA, OOP, and DBMS, with 500+ LeetCode problems solved and demonstrated " +
  "success architecting RESTful APIs and secure authentication systems.";

export const ABOUT_PARAGRAPHS = [
  "I build complete, production-style MERN applications end to end \u2014 from REST APIs and " +
  "database schemas to responsive, polished interfaces. My recent work spans an AI-assisted " +
  "tele-dentistry platform, a civic issue reporting system, and a real-time collaborative code " +
  "editor, each shipped as a fully working full-stack product.",
  "Alongside application development, I've solved 500+ problems on LeetCode, giving me a solid " +
  "grounding in Data Structures & Algorithms, Object-Oriented Programming, and Database " +
  "Management Systems \u2014 the fundamentals that keep my code efficient, structured, and interview-ready.",
];

// =============================================================================
// EDUCATION
// =============================================================================
export const EDUCATION = [
  {
    level: "B.Tech",
    title: "Computer Science & Engineering",
    institute: "SITCOE",
    duration: "2023 \u2013 2027",
    score: "CGPA: 8.05/10",
  },
  {
    level: "HSC",
    title: "Higher Secondary School",
    institute: "Sangola Vidyamandir Junior College",
    duration: "2022 \u2013 2023",
    score: "63.17%",
  },
  {
    level: "SSC",
    title: "Secondary School ",
    institute: "Sangola Vidyamandir Prashala",
    duration: "2020 \u2013 2021",
    score: "91.40%",
  },
];

// =============================================================================
// STATS (About section)
// =============================================================================
export const STATS = [
  { value: "10+", label: "Full-Stack Apps" },
  { value: "500+", label: "LeetCode Solved" },
  { value: "8.05", label: "CGPA" },
];

// Core stack highlight strip shown under the About bio
export const CORE_STACK = ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript"];

// =============================================================================
// TECHNICAL SKILLS (Skills section - icon based, no invented percentages)
// =============================================================================
export const SKILLS_GROUPS = [
  {
    name: "Languages",
    accent: "#00e5ff",
    skills: ["JavaScript", "Java"],
  },
  {
    name: "Frontend",
    accent: "#00ff88",
    skills: ["React.js", "Redux Toolkit", "React Router", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    name: "Backend",
    accent: "#7b61ff",
    skills: ["Node.js", "Express.js", "RESTful APIs", "JWT Authentication"],
  },
  {
    name: "Database & Tools",
    accent: "#ff9500",
    skills: [
      "MongoDB",
      "MySQL",
      "Mongoose",
      "Axios",
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "MongoDB Atlas",
      "Cloudinary",
    ],
  },
  {
    name: "CS Fundamentals",
    accent: "#ff6b6b",
    skills: ["DSA", "OOP", "DBMS"],
  },
];
// =============================================================================
// ACHIEVEMENTS
// =============================================================================
export const ACHIEVEMENTS = [
  {
    title: "500+ LeetCode Problems Solved",
    detail: "Solved 500+ Data Structures and Algorithms problems on LeetCode.",
    icon: "leetcode",
  },
  {
    title: "200-Day Coding Streak",
    detail: "Maintained a consistent 200-day coding practice streak.",
    icon: "trophy",
  },
  {
    title: "10+ Full-Stack Applications",
    detail: "Built and worked on 10+ full-stack web applications.",
    icon: "medal",
  },
];
// =============================================================================
// EXPERIENCE
// =============================================================================
export const EXPERIENCES = [
  {
    title: "React.js Development Intern",
    company: "Tecspeak IT Solutions",
    duration: "20 May 2025 \u2013 30 June 2025",
    description: [
      "Enhanced 10+ reusable React.js functional components using React Hooks across 10+ web pages, accelerating feature deployment by 25%.",
      "Built responsive user interfaces across 10+ web pages using React.js, JavaScript, HTML5, and CSS3.",
      "Optimized application performance through debugging and code refactoring, reducing page load time by 20%.",
    ],
    tags: ["React.js", "JavaScript", "HTML5", "CSS3", "React Hooks"],
  },
];

// =============================================================================
// PROJECTS
// =============================================================================
export const PROJECTS = [
  {
    featured: true,
    title: "Dental Disease Detection Using Panoramic X-Rays",
    role: "Backend Developer",
    accent: "#00e5ff",
    description:
      "AI-powered tele-dentistry platform using YOLOv8 to detect dental diseases from panoramic " +
      "X-rays and visualize abnormalities with bounding boxes.",
    highlights: [
      "Engineered 15+ RESTful APIs using Node.js and Express.js to handle secure authentication, patient records, X-ray uploads, diagnosis management, and report generation; tested against 50+ patient records.",
      "Integrated Python-based YOLOv8 and PyTorch AI microservices into the backend infrastructure to process 500+ diagnostic X-rays with bounding boxes and 87% confidence accuracy.",
    ],
    stack: [
      "React Native",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "RESTful APIs",
      "JWT",
      "Python",
      "YOLOv8",
      "PyTorch",
      "Tailwind CSS",
    ],
    stat: { value: "20+", label: "REST APIs" },
    stat2: { value: "500+", label: "X-Rays Processed" },
    stat3: { value: "90%", label: "Confidence Accuracy" },
    github: "https://github.com/Rohan-Codes702/DentAI",
    live: null,
  },
  {
    title: "CivicConnect",
    role: "Full-Stack Developer",
    accent: "#00ff88",
    description:
      "Full-stack civic issue reporting platform enabling citizens to submit, track, and manage " +
      "public complaints with secure authentication and geolocation tagging.",
    highlights: [
      "Expanded a responsive MERN web application supporting 50+ concurrent citizen accounts submitting, monitoring, and resolving municipal complaints.",
      "Implemented secure JWT authentication, Cloudinary image uploads, and geolocation tagging with MongoDB and Mongoose.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "RESTful APIs", "JWT", "Cloudinary", "Tailwind CSS"],
    stat: { value: "50+", label: "Concurrent Accounts" },
    github: "https://github.com/Rohan-Codes702/Civic_Connect",
    live: null,
  },
  {
    title: "DevSphere",
    role: "Full-Stack Developer",
    accent: "#7b61ff",
    description:
      "Real-time collaborative IDE enabling multiple users to edit code, manage project " +
      "workspaces, and synchronize changes securely with integrated authentication.",
    highlights: [
      "Improved a collaborative code editor supporting 10+ concurrent developer sessions by implementing real-time code synchronization and secure project workspace management.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "RESTful APIs", "JWT", "WebSockets", "Tailwind CSS"],
    stat: { value: "10+", label: "Concurrent Sessions" },
    github: "https://github.com/Rohan-Codes702/DevSphere-Online-Collaborative-Code-IDE",
    live: null,
  },
  {
    title: "Taskly",
    role: "Full-Stack Developer",
    accent: "#38bdf8",
    description:
      "Secure full-stack task management application featuring JWT-based authentication with HTTP-only cookies, password hashing, and complete CRUD operations with pagination, search, and filtering.",
    highlights: [
      "Built a secure backend architecture with Express.js and MongoDB, implementing JWT authentication stored in HTTP-only cookies and bcrypt password hashing.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Tailwind CSS", "Axios"],
    stat: { value: "100%", label: "Secure Auth" },
    github: "https://github.com/Rohan-Codes702/Taskly-Task_Management_Application",
    live: "https://taskly-frontend-neon.vercel.app/",
  },
  {
    title: "BookStore System",
    role: "Full-Stack Developer",
    accent: "#f59e0b",
    description:
      "Full-stack bookstore management application featuring a complete frontend and backend architecture for browsing, managing, and organizing bookstore inventories.",
    highlights: [
      "Developed a structured full-stack application with a dedicated frontend and backend separation for seamless bookstore operations.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "RESTful APIs"],
    stat: { value: "Full-Stack", label: "Architecture" },
    github: "https://github.com/Rohan-Codes702/BookStore_System",
    live: null,
  },
];

// =============================================================================
// SOCIAL LINKS
// =============================================================================
export const SOCIAL_LINKS = {
  GitHub: "https://github.com/Rohan-Codes702",
  LinkedIn: "https://www.linkedin.com/in/rohanmane2005",
  LeetCode: "https://leetcode.com/u/Rohan702/",
  GeeksforGeeks: "https://www.geeksforgeeks.org/profile/manerohan?tab=activity",
};
