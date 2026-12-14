import type { ExperienceEntry, TimelineTrack } from "../types/experience";

/** Start of professional experience (internship at Data Construct). */
export const careerStart = new Date(2025, 1, 1);

export const experience: ExperienceEntry = {
  organization: "Data Construct Pvt. Ltd.",
  location: "Lalitpur, Nepal",
  period: "Feb 2025 — Present",
  progression: ["Intern", "Mid-Level Full Stack Developer"],
  highlights: [
    "Developed a live exam platform with per-student shuffled papers, autosave and auto-submit, preventing answer sharing.",
    "Engineered a dynamic programming algorithm for PrepBox.net's exam paper generation system, achieving a 15× reduction in computation and generating 5,000 questions in less than 500 ms.",
    "Designed and implemented a scalable, component-driven dashboard architecture with 20+ reusable UI components, accelerating the development of new data views by approximately 40% across HEI Nexus.",
    "Engineered 30+ RESTful APIs and a dynamic-pricing booking engine for iCaptain, powering enterprise sports reservation workflows.",
  ],
  review: {
    title: "Code review & QA",
    description: "Reviewed and tested municipal government systems.",
    systems: [
      {
        name: "Project Management System",
        client: "Lalitpur Metropolitan City Office",
        site: {
          label: "pms.lmc.gov.np",
          href: "https://pms.lmc.gov.np/login",
          available: true,
        },
      },
      {
        name: "Municipal Plan Management System",
        client: "Mechinagar Municipality Office, Jhapa",
        site: {
          label: "mms.dataconstruct.com.np",
          href: "https://mms.dataconstruct.com.np/",
          available: true,
        },
      },
    ],
  },
};

export const education = {
  degree: "Bachelor of Computer Engineering",
  school: "Nepal College of Information Technology, Pokhara University",
  period: "2021 — 2025",
};

export const certification = {
  name: "AWS Academy Cloud Foundations",
  issuer: "AWS Academy Graduate",
};

/**
 * The bars of the experience timeline, top to bottom. Only the years of the degree are known here,
 * so its bar runs from the start of 2021 to the middle of 2025: adjust the months if they are off.
 */
export const timelineTracks: TimelineTrack[] = [
  {
    id: "education",
    label: "Engineering degree",
    start: new Date(2021, 0, 1),
    end: new Date(2025, 6, 1),
  },
  { id: "work", label: "Data Construct", start: careerStart, end: null },
];
