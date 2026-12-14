import type { ExperienceEntry, TimelineTrack } from '../types/experience';

/** Start of professional experience (internship at Data Construct). */
export const careerStart = new Date(2025, 1, 1);

export const experience: ExperienceEntry = {
  organization: 'Data Construct Pvt. Ltd.',
  location: 'Lalitpur, Nepal',
  period: 'Feb 2025 — Present',
  progression: ['Intern', 'Mid-Level Full Stack Developer'],
  highlights: [
    'Built production platforms for exam, education and sports clients',
    'Designed 30+ REST endpoints and a booking engine for iCaptain',
    'Cut time to build new HEI Nexus data views by about 40%',
    'Code review and QA for two municipal government systems',
  ],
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

/**
 * The bars of the experience timeline, top to bottom. Only the years of the degree are known here,
 * so its bar runs from the start of 2021 to the middle of 2025: adjust the months if they are off.
 */
export const timelineTracks: TimelineTrack[] = [
  { id: 'education', label: 'Engineering degree', start: new Date(2021, 0, 1), end: new Date(2025, 6, 1) },
  { id: 'work', label: 'Data Construct', start: careerStart, end: null },
];
