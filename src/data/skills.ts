import type { SkillGroup } from "../types/skill";

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "Python",
      "FastAPI",
      "REST APIs",
    ],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "TypeORM", "SQL"],
  },
  {
    title: "Libraries",
    items: ["React Hook Form", "Zod", "TanStack Query"],
  },
  {
    title: "DevOps",
    items: ["Git", "GitHub", "Docker"],
  },
];
