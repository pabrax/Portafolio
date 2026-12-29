import { Bot, Database, ScanSearch, Smartphone, TableProperties, Workflow, type LucideIcon } from "lucide-react";

/** Brand logos in public/icons/tech.svg (Simple Icons 11.0.0, CC0). Each name is a symbol id. */
type BrandIcon =
  | "amazonredshift"
  | "amazons3"
  | "astro"
  | "docker"
  | "fastapi"
  | "git"
  | "github"
  | "gnubash"
  | "googleappsscript"
  | "linux"
  | "looker"
  | "nextdotjs"
  | "nodedotjs"
  | "openjdk"
  | "pandas"
  | "postgresql"
  | "powerbi"
  | "powershell"
  | "python"
  | "react"
  | "tailwindcss"
  | "typescript";

/** Concepts, and products with no logo in Simple Icons. */
const genericIcons = {
  "ai-agents": Bot,
  appsheet: Smartphone,
  athena: ScanSearch,
  etl: Workflow,
  "power-query": TableProperties,
  sql: Database,
} satisfies Record<string, LucideIcon>;

export type TechIconName = BrandIcon | keyof typeof genericIcons;

/** Decorative: always render it next to the technology name. */
export function TechIcon({ name, className }: { name: TechIconName; className?: string }) {
  if (name in genericIcons) {
    const Icon = genericIcons[name as keyof typeof genericIcons];
    return <Icon aria-hidden="true" className={className} />;
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <use href={`/icons/tech.svg#${name}`} />
    </svg>
  );
}
