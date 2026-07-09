import type { ReactNode } from "react";
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Sparkles,
  Wrench,
} from "lucide-react";

import {
  MotionSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion-wrapper";
import { SectionHeading } from "@/components/section-heading";
import { TechBackground } from "@/components/tech-background";
import { skillGroups } from "@/lib/data";

const categoryIcons: Record<string, ReactNode> = {
  Programming: <Code2 className="size-5" />,
  "Machine Learning": <Brain className="size-5" />,
  "Generative AI": <Sparkles className="size-5" />,
  Frameworks: <Cpu className="size-5" />,
  Libraries: <Database className="size-5" />,
  Tools: <Wrench className="size-5" />,
};

export function Skills() {
  return (
    <MotionSection id="skills" className="relative overflow-hidden py-24">
      <TechBackground variant="subtle" />
      <div className="section-container relative">
        <SectionHeading
          label="Skills"
          title="Technical Expertise"
          description="A comprehensive toolkit spanning programming, ML, and Generative AI."
        />

        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <StaggerItem key={group.category}>
              <div className="glass-card group h-full p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-md">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    {categoryIcons[group.category] ?? (
                      <Database className="size-5" />
                    )}
                  </div>
                  <h3 className="font-semibold">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border/60 bg-background/60 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </MotionSection>
  );
}
