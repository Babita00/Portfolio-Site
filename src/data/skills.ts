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
    items: [
      "React Hook Form",
      "Zod",
      "TanStack Query",
      "shadcn/ui",
      "Recharts",
      "Jest",
    ],
  },
  {
    title: "DevOps",
    items: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "Docker",
      "Fly.io",
      "Cloudflare R2",
      "AWS SES",
      "Turborepo",
      "pnpm",
    ],
  },
];
