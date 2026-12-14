import type { Showcase } from '../types/showcase';

/** Projects shown on the 3D stack in the hero, in selector order. Add an entry here to show another. */
export const showcases: Showcase[] = [
  {
    slug: 'international-education',
    previewIndex: 1,
    name: 'Study-Abroad CRM',
    tech: {
      interface: 'Next.js · two apps',
      api: 'NestJS · role guards',
      data: 'PostgreSQL · Prisma',
    },
  },
  {
    slug: 'interview-for-you',
    previewIndex: 0,
    name: 'Interview For You',
    tech: {
      interface: 'Next.js · video recorder',
      api: 'FastAPI · AI scoring',
      data: 'PostgreSQL · pgvector',
    },
  },
  {
    slug: 'prepbox',
    previewIndex: 0,
    name: 'Prepbox',
    tech: {
      interface: 'React · timed exams',
      api: 'Express · eSewa, Khalti',
      data: 'Attempts · results',
    },
  },
];
