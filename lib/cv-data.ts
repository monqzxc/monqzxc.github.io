import { personalProjects, projects, type Project } from "./projects.ts";

export type CvEntry = { title: string; organization: string; period: string; details: string; url?: string };
export type CvData = {
  name: string; role: string; email: string; phone: string; location: string; website: string;
  summary: string; skills: string; eligibility: string; interests: string;
  experience: CvEntry[]; projects: CvEntry[]; education: CvEntry[]; certifications: CvEntry[]; training: CvEntry[]; awards: CvEntry[];
};
export type Certificate = { title: string; issuer: string; issued: string; coursera: string; credly?: string };
export const googleCertificates: Certificate[] = [
  { title: "AI for Brainstorming and Planning", issuer: "Google · Coursera", issued: "November 2026", coursera: "https://coursera.org/share/e977a9e6e7b7095763b3e862b1f5977d", credly: "https://www.credly.com/badges/532d2afd-c52d-4d2d-b1e6-65ea3b84f17a/public_url" },
  { title: "AI Fundamentals", issuer: "Google · Coursera", issued: "November 2026", coursera: "https://coursera.org/share/0d8d5f9248de0db99df050f69da8e513", credly: "https://www.credly.com/badges/5a8a5a26-4b14-4862-bc84-cef03e076c53/public_url" },
  { title: "AI for App Building", issuer: "Google · Coursera", issued: "October 2025", coursera: "https://coursera.org/share/d1532b27755e5c4fb2212477622f5294", credly: "https://www.credly.com/badges/7d7e3443-3fb6-45be-b898-c6b859b4c9c1/public_url" },
  { title: "Foundations: Data, Data, Everywhere", issuer: "Google · Coursera", issued: "February 2025", coursera: "https://coursera.org/share/78af210e6c4c5d485cd4eb9ca40b6dae" },
];
const certificateEntry = (title: string) => {
  const cert = googleCertificates.find(c => c.title === title)!;
  return { title: cert.title, organization: cert.issuer, period: cert.issued, details: "", url: cert.coursera };
};
export const blankEntry = (): CvEntry => ({ title: "", organization: "", period: "", details: "" });
export const blankCv = (): CvData => ({
  name: "", role: "", email: "", phone: "", location: "", website: "", summary: "", skills: "", eligibility: "", interests: "",
  experience: [blankEntry()], projects: [], education: [blankEntry()], certifications: [], training: [], awards: [],
});
// The CV uses fuller descriptions than the short carousel summaries in lib/projects.ts.
const cvProjectDetails: Record<Project["id"], string> = {
  "tesda-track": "AI-driven training and assessment center recommendations. Match a learner's goal, in English, Filipino or Taglish, to TESDA qualifications, then rank nearby training and assessment centers with an explained score.",
  "application-exam-management": "From a competency-based question bank to randomized applicant exams and automatically scored results.",
  "hris-process": "Connect offices, plantilla positions, employee records, and daily time records in one personnel workflow.",
  "job-application": "Follow an applicant from finding an opening and submitting requirements through assessment and appointment.",
  "pcr-management": "Set office commitments, track monthly accomplishments, rate performance, and approve the final report.",
  "pds-generation": "Turn personal information, education, work history, and training records into a print-ready Personal Data Sheet.",
  "arta-client-survey": "Collect client feedback through office QR links, monitor responses, and generate regional or nationwide satisfaction reports.",
  "zepimon": "A Pokémon walking game for Amazfit watches. Eggs hatch at 5 km and evolve as you go, with a phone app for the Dex, missions and expeditions.",
};
export const monCv: CvData = {
  name: "Anthony Cabigayan", role: "Software Engineer", email: "suppmon27@gmail.com", phone: "", location: "Manila, Philippines", website: "github.com/monqzxc",
  summary: "Full-stack developer building software since 2017, first with .NET Framework and MSSQL, then Laravel, Vue, and Python since 2022. Builds dependable public-sector systems for performance management, recruitment, personnel records, document automation, and AI-driven training recommendations.",
  skills: "PHP / Laravel\nPython / FastAPI\n.NET / MSSQL\nVue.js / Inertia.js\nJavaScript / React / Next.js\nMySQL / PostgreSQL\nDocker / Git\nPDF generation / Workflow design\nAI-assisted app building\nAI for brainstorming and planning\nData analysis fundamentals",
  eligibility: "Career Service Professional\nMarch 13, 2022 · Muntinlupa\nRating: 82.5%",
  interests: "Traveling, running, watching anime, gaming, and reading.",
  experience: [
    { title: "Full-Stack Developer", organization: "TESDA", period: "November 2022 - Present", details: "Stack: Laravel 12, Vue 3 + Inertia, Python / FastAPI, React, MySQL, PostgreSQL + pgvector, Docker.\nBuilt TESDA-TRACK, an AI-driven training and assessment center recommender using a fine-tuned multilingual embedding model.\nBuilt PCR Management, HRIS, Application Exam Management, Job Application, and ARTA Client Survey systems.\nAutomated Personal Data Sheet generation with QR verification." },
    { title: "Freelance work", organization: "Independent", period: "April 2022 - October 2022", details: "" },
    { title: "IT Support Staff", organization: "TESDA Region IV-A", period: "January 2020 - March 2022", details: "Worked with .NET alongside IT support duties." },
  ],
  projects: [
    ...projects.map(project => ({ title: project.title, organization: project.tags.join(" · "), period: "", details: cvProjectDetails[project.id] })),
    ...personalProjects.map(project => ({ title: `${project.title} (personal project)`, organization: project.tags.join(" · "), period: "", details: cvProjectDetails[project.id] })),
  ],
  education: [
    { title: "BS in Computer Science", organization: "St. Nicolas College of Business and Technology", period: "June 2016 - March 2019", details: "" },
    { title: "2-year Computer Programming", organization: "St. Nicolas College of Business and Technology", period: "June 2014 - April 2016", details: "" },
  ],
  certifications: [],
  training: [
    certificateEntry("AI for Brainstorming and Planning"),
    certificateEntry("AI Fundamentals"),
    { title: "Responsible and Ethical Use of Generative AI", organization: "DICT Region 5", period: "October 13, 2025 · 2 hours", details: "" },
    certificateEntry("AI for App Building"),
    { title: "Introduction to IT Acquisition", organization: "University of the Philippines System - ITDC", period: "September 3, 2025 · 2 hours", details: "" },
    { title: "Introduction to IT Project Management", organization: "University of the Philippines System - ITDC", period: "August 6, 2025 · 2 hours", details: "" },
    certificateEntry("Foundations: Data, Data, Everywhere"),
    { title: "Architecting on AWS", organization: "Trainocate", period: "January 22-24, 2025 · 24 hours", details: "" },
    { title: "Technical Essentials on AWS", organization: "Trainocate", period: "January 20, 2025 · 8 hours", details: "" },
  ],
  awards: [
    { title: "WorldSkills Kazan", organization: "Team Philippines · IT Software Solutions for Business", period: "2019", details: ".NET Framework, MSSQL", url: "https://www.credly.com/badges/07a81712-0ffb-459b-934c-f68c680caa93/public_url" },
    { title: "Medallion for Excellence · ITSSB", organization: "WorldSkills ASEAN Bangkok", period: "2018", details: ".NET Framework, MSSQL" },
    { title: "Silver Medal · ITSSB", organization: "Zonal Skills Competition", period: "2017", details: ".NET Framework, MSSQL" },
    { title: "Gold Medals · ITSSB", organization: "Regional and Provincial Skills Competitions", period: "2017", details: ".NET Framework, MSSQL" },
  ],
};
