import type { TechIconName } from "@/components/common/TechIcon";

export type Skill = { name: string; icon: TechIconName };

export type SkillCategory = {
  title: string;
  skills: Skill[];
  /** Presentation weight in the bento grid: how central the area is to the current role. */
  weight: "lead" | "major" | "minor";
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Datos",
    weight: "lead",
    skills: [
      { name: "Python", icon: "python" },
      { name: "Pandas", icon: "pandas" },
      { name: "SQL", icon: "sql" },
      { name: "Power BI", icon: "powerbi" },
      { name: "Power Query", icon: "power-query" },
      { name: "ETL", icon: "etl" },
    ],
  },
  {
    title: "Cloud",
    weight: "minor",
    skills: [
      { name: "AWS Athena", icon: "athena" },
      { name: "AWS S3", icon: "amazons3" },
      { name: "AWS Redshift", icon: "amazonredshift" },
    ],
  },
  {
    title: "Backend",
    weight: "minor",
    skills: [
      { name: "FastAPI", icon: "fastapi" },
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Java", icon: "openjdk" },
      { name: "PostgreSQL", icon: "postgresql" },
    ],
  },
  {
    title: "Frontend",
    weight: "major",
    skills: [
      { name: "Astro", icon: "astro" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
    ],
  },
  {
    title: "Automatización",
    weight: "major",
    skills: [
      { name: "Google Apps Script", icon: "googleappsscript" },
      { name: "AppSheet", icon: "appsheet" },
      { name: "Looker Studio", icon: "looker" },
      { name: "Bash", icon: "gnubash" },
      { name: "PowerShell", icon: "powershell" },
    ],
  },
  {
    title: "Infra y herramientas",
    weight: "major",
    skills: [
      { name: "Linux", icon: "linux" },
      { name: "Docker", icon: "docker" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Agentes de IA", icon: "ai-agents" },
    ],
  },
];
