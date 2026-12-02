export type Skill = { name: string; level: number };

export type SkillGroup = {
  key: string;
  title: string;
  short: string;
  items: Skill[];
};

export const LEVEL_LABELS = ["", "Learning", "Basic", "Intermediate", "Advanced", "Expert"];

export const skillGroups: SkillGroup[] = [
  {
    key: "frontend",
    title: "Frontend",
    short: "Frontend",
    items: [
      { name: "JavaScript", level: 4 },
      { name: "TypeScript", level: 3 },
      { name: "React.js", level: 4 },
      { name: "Next.js", level: 4 },
      { name: "Redux", level: 3 },
      { name: "Tailwind CSS", level: 4 },
      { name: "HTML5", level: 4 },
      { name: "CSS3", level: 4 },
    ],
  },
  {
    key: "backend",
    title: "Backend",
    short: "Backend",
    items: [
      { name: "Node.js", level: 4 },
      { name: "Express.js", level: 4 },
      { name: "REST APIs", level: 4 },
      { name: "JWT", level: 4 },
      { name: "MVC Architecture", level: 3 },
    ],
  },
  {
    key: "database",
    title: "Database",
    short: "Database",
    items: [
      { name: "MongoDB", level: 4 },
      { name: "Firebase", level: 3 },
      { name: "Supabase", level: 2 },
      { name: "Redis", level: 2 },
    ],
  },
  {
    key: "tools",
    title: "Tools & Deployment",
    short: "Tools",
    items: [
      { name: "Git", level: 4 },
      { name: "GitHub", level: 4 },
      { name: "Vercel", level: 4 },
      { name: "Cloudinary", level: 3 },
      { name: "Docker", level: 2 },
      { name: "AWS", level: 2 },
      { name: "CI/CD", level: 2 },
    ],
  },
  {
    key: "practices",
    title: "Engineering Practices",
    short: "Practices",
    items: [
      { name: "SDLC", level: 3 },
      { name: "Agile Workflows", level: 3 },
      { name: "System Design", level: 3 },
      { name: "Performance Optimization", level: 3 },
      { name: "Unit & Integration Testing", level: 2 },
    ],
  },
];