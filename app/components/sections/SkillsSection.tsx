import { skillCategories, type SkillCategory } from "@/data/skills";
import { Section } from "../common/Section";
import { SectionHeading } from "../common/SectionHeading";
import { TechIcon } from "../common/TechIcon";

const tileLayout: Record<string, string> = {
  Datos: "lg:col-span-2 lg:row-span-2",
  Cloud: "lg:col-span-1",
  Backend: "lg:col-span-1",
  Frontend: "lg:col-span-2",
  Automatización: "lg:col-span-2",
  "Infra y herramientas": "sm:col-span-2",
};

function LeadTile({ category }: { category: SkillCategory }) {
  return (
    <div className="flex flex-col justify-between rounded-3xl bg-brand p-7 text-brand-foreground sm:col-span-2 sm:p-9 lg:row-span-2">
      <h3 className="text-sm font-bold uppercase tracking-widest">{category.title}</h3>
      <ul aria-label={category.title} className="font-display-tight mt-10 grid gap-x-6 gap-y-6 text-3xl leading-tight sm:grid-cols-[auto_auto] sm:gap-y-8 sm:text-4xl lg:grid-cols-1 xl:grid-cols-[auto_auto] xl:gap-y-10 xl:text-[2rem]">
        {category.skills.map(({ name, icon }) => (
          <li key={name} className="flex items-center gap-3">
            <TechIcon name={icon} className="size-8 shrink-0 sm:size-9" />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SkillsSection() {
  return (
    <Section id="skills" titleId="skills-title" tone="tint">
      <SectionHeading id="skills-title">Skills y tecnologías</SectionHeading>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillCategories.map((category) =>
          category.weight === "lead" ? (
            <LeadTile key={category.title} category={category} />
          ) : (
            <div
              key={category.title}
              className={`rounded-3xl p-6 ${tileLayout[category.title] ?? ""} ${
                category.title === "Cloud" ? "bg-steel text-background dark:bg-secondary dark:text-foreground" : "border bg-card"
              }`}
            >
              <h3 className="mb-4 text-sm font-bold uppercase tracking-widest">{category.title}</h3>
              {category.title === "Cloud" ? (
                <ul aria-label={category.title} className="font-display-tight space-y-3 text-2xl leading-tight">
                  {category.skills.map(({ name, icon }) => (
                    <li key={name} className="flex items-center gap-3">
                      <TechIcon name={icon} className="size-6 shrink-0" />
                      {name}
                    </li>
                  ))}
                </ul>
              ) : (
                <ul aria-label={category.title} className="flex flex-wrap gap-2">
                  {category.skills.map(({ name, icon }) => (
                    <li key={name} className="tech-badge gap-2 px-3 py-1.5 text-sm">
                      <TechIcon name={icon} className="size-5 shrink-0 text-primary" />
                      {name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ),
        )}
      </div>
    </Section>
  );
}
