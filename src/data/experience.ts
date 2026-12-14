import type { ExperienceEntry } from '../types/experience';

/** Start of professional experience (internship at Data Construct). Used to compute years of experience. */
export const careerStart = new Date(2025, 1, 1);

export const experience: ExperienceEntry = {
  organization: 'Data Construct Pvt. Ltd.',
  location: 'Lalitpur, Nepal',
  period: 'Feb 2025 — Present',
  progression: ['Intern', 'Mid-Level Full Stack Developer'],
  review: {
    title: 'Code review & QA',
    description: 'Reviewed and tested municipal government systems.',
    systems: [
      {
        name: 'Project Management System',
        client: 'Lalitpur Metropolitan City Office',
        site: { label: 'pms.lmc.gov.np', href: 'https://pms.lmc.gov.np/login', available: true },
      },
      {
        name: 'Municipal Plan Management System',
        client: 'Mechinagar Municipality Office, Jhapa',
        site: { label: 'mms.dataconstruct.com.np', href: 'https://mms.dataconstruct.com.np/', available: true },
      },
    ],
  },
};

export const education = {
  degree: 'Bachelor of Computer Engineering',
  school: 'Nepal College of Information Technology, Pokhara University',
  period: '2021 — 2025',
};

export const certification = {
  name: 'AWS Academy Cloud Foundations',
  issuer: 'AWS Academy Graduate',
};
