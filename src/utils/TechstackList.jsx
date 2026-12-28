import { BsFiletypeHtml, BsFiletypeCss, BsBootstrap } from "react-icons/bs";
import { BiLogoPython } from "react-icons/bi";
import {
  FaBolt,
  FaCode,
  FaCubes,
  FaDatabase,
  FaExchangeAlt,
  FaProjectDiagram,
  FaSearch,
  FaServer,
  FaSitemap,
} from "react-icons/fa";
import {
  SiAmazoncloudwatch,
  SiAmazonec2,
  SiAmazoniam,
  SiAmazons3,
  SiAwslambda,
  SiCplusplus,
  SiDbeaver,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGithub,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiTailwindcss,
  SiVisualstudiocode,
} from "react-icons/si";

// Groups follow the "Technical Skills" section of the resume.
// Shown in this order on the page.
export const TechCategories = [
  "Languages & Frameworks",
  "Databases",
  "Cloud & AWS Services",
  "Tools",
  "Core Skills",
];

export const TechstackList = [
  // ---- Languages & Frameworks ----
  { _id: 1, category: "Languages & Frameworks", name: "Python", icon: BiLogoPython },
  { _id: 2, category: "Languages & Frameworks", name: "C / C++", icon: SiCplusplus },
  { _id: 3, category: "Languages & Frameworks", name: "JavaScript", icon: SiJavascript },
  { _id: 4, category: "Languages & Frameworks", name: "SQL", icon: FaDatabase },
  { _id: 5, category: "Languages & Frameworks", name: "FastAPI", icon: SiFastapi },
  { _id: 6, category: "Languages & Frameworks", name: "React JS", icon: SiReact },
  { _id: 7, category: "Languages & Frameworks", name: "Node.js", icon: SiNodedotjs },
  // { _id: 8, category: "Languages & Frameworks", name: "Express JS", icon: SiExpress },
  { _id: 9, category: "Languages & Frameworks", name: "REST APIs", icon: FaExchangeAlt },
  { _id: 10, category: "Languages & Frameworks", name: "HTML", icon: BsFiletypeHtml },
  { _id: 11, category: "Languages & Frameworks", name: "CSS", icon: BsFiletypeCss },
  // { _id: 12, category: "Languages & Frameworks", name: "Bootstrap", icon: BsBootstrap },
  // { _id: 13, category: "Languages & Frameworks", name: "Tailwind", icon: SiTailwindcss },

  // ---- Databases ----
  { _id: 20, category: "Databases", name: "MySQL", icon: SiMysql },
  { _id: 21, category: "Databases", name: "PostgreSQL", icon: SiPostgresql },
  { _id: 22, category: "Databases", name: "MongoDB", icon: SiMongodb },

  // ---- Cloud & AWS Services ----
  { _id: 30, category: "Cloud & AWS Services", name: "S3", icon: SiAmazons3 },
  { _id: 31, category: "Cloud & AWS Services", name: "Lambda", icon: SiAwslambda },
  { _id: 32, category: "Cloud & AWS Services", name: "Step Functions", icon: FaSitemap },
  { _id: 33, category: "Cloud & AWS Services", name: "EC2", icon: SiAmazonec2 },
  { _id: 34, category: "Cloud & AWS Services", name: "Athena", icon: FaSearch },
  { _id: 35, category: "Cloud & AWS Services", name: "Glue", icon: FaCubes },
  { _id: 36, category: "Cloud & AWS Services", name: "EventBridge", icon: FaBolt },
  { _id: 37, category: "Cloud & AWS Services", name: "IAM", icon: SiAmazoniam },
  { _id: 38, category: "Cloud & AWS Services", name: "CloudWatch", icon: SiAmazoncloudwatch },

  // ---- Tools ----
  { _id: 40, category: "Tools", name: "Git / GitHub", icon: SiGithub },
  { _id: 41, category: "Tools", name: "Docker", icon: SiDocker },
  { _id: 42, category: "Tools", name: "Linux", icon: SiLinux },
  { _id: 43, category: "Tools", name: "VS Code", icon: SiVisualstudiocode },
  { _id: 44, category: "Tools", name: "Postman", icon: SiPostman },
  { _id: 45, category: "Tools", name: "DBeaver CE", icon: SiDbeaver },
  { _id: 46, category: "Tools", name: "MongoDB Compass", icon: SiMongodb },

  // ---- Core Skills ----
  { _id: 50, category: "Core Skills", name: "DSA", icon: FaProjectDiagram },
  { _id: 51, category: "Core Skills", name: "DBMS", icon: FaServer },
  { _id: 52, category: "Core Skills", name: "OOP", icon: FaCode },
];
