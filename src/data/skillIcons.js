import {
  SiJavascript,
  SiReact,
  SiRedux,
  SiReactrouter,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiMongoose,
  SiAxios,
  SiGit,
  SiGithub,
  SiPostman,
  SiCloudinary,
} from "react-icons/si";

import {
  FaJava,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  TbApi,
  TbBinaryTree,
} from "react-icons/tb";

import {
  VscSymbolClass,
  VscVscode,
} from "react-icons/vsc";

import { MdStorage } from "react-icons/md";

/**
 * Maps skill names from content.js
 * to their corresponding React Icon
 * and brand-accurate accent color.
 */
export const SKILL_ICON_MAP = {
  // ================================
  // Languages
  // ================================

  JavaScript: {
    Icon: SiJavascript,
    color: "#F7DF1E",
  },

  Java: {
    Icon: FaJava,
    color: "#F89820",
  },

  // ================================
  // Frontend
  // ================================

  "React.js": {
    Icon: SiReact,
    color: "#61DAFB",
  },

  "Redux Toolkit": {
    Icon: SiRedux,
    color: "#764ABC",
  },

  "React Router": {
    Icon: SiReactrouter,
    color: "#CA4245",
  },

  HTML5: {
    Icon: FaHtml5,
    color: "#E34F26",
  },

  CSS3: {
    Icon: FaCss3Alt,
    color: "#1572B6",
  },

  "Tailwind CSS": {
    Icon: SiTailwindcss,
    color: "#38BDF8",
  },

  // ================================
  // Backend
  // ================================

  "Node.js": {
    Icon: SiNodedotjs,
    color: "#83CD29",
  },

  "Express.js": {
    Icon: SiExpress,
    color: "#FFFFFF",
  },

  "RESTful APIs": {
    Icon: TbApi,
    color: "#00E5FF",
  },

  "JWT Authentication": {
    Icon: SiJsonwebtokens,
    color: "#FB015B",
  },

  // ================================
  // Database
  // ================================

  MongoDB: {
    Icon: SiMongodb,
    color: "#47A248",
  },

  MySQL: {
    Icon: SiMysql,
    color: "#4479A1",
  },

  Mongoose: {
    Icon: SiMongoose,
    color: "#F04D35",
  },

  "MongoDB Atlas": {
    Icon: SiMongodb,
    color: "#00ED64",
  },

  // ================================
  // Tools / Libraries
  // ================================

  Axios: {
    Icon: SiAxios,
    color: "#5A29E4",
  },

  Git: {
    Icon: SiGit,
    color: "#F05032",
  },

  GitHub: {
    Icon: SiGithub,
    color: "#FFFFFF",
  },

  "VS Code": {
    Icon: VscVscode,
    color: "#007ACC",
  },

  Postman: {
    Icon: SiPostman,
    color: "#FF6C37",
  },

  Cloudinary: {
    Icon: SiCloudinary,
    color: "#3448C5",
  },

  // ================================
  // CS Fundamentals
  // ================================

  DSA: {
    Icon: TbBinaryTree,
    color: "#00E5FF",
  },

  OOP: {
    Icon: VscSymbolClass,
    color: "#7B61FF",
  },

  DBMS: {
    Icon: MdStorage,
    color: "#FF9500",
  },
};