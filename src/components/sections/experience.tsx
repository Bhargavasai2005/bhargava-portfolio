import { Building2, MapPin } from "lucide-react";

import {
  MotionSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion-wrapper";
import { SectionHeading } from "@/components/section-heading";
import { TechBackground } from "@/components/tech-background";
import { experiences } from "@/lib/data";

export function Experience() {
  return (
    <MotionSection id="experience" className="relative overflow-hidden py-24">
      <TechBackground variant="section" />
      <div className="section-container relative">
        <SectionHeading
          label="Experience"
          title="Professional Journey"
          description="Building AI solutions and delivering impact at NeXCen Global."
        />

        <StaggerContainer className="relative mx-auto max-w-3xl space-y-8">
          <div className="absolute top-0 left-6 hidden h-full w-px bg-border md:block" />

          {experiences.map((exp) => (
            <StaggerItem key={`${exp.title}-${exp.period}`}>
              <div className="relative md:pl-16">
                <div className="absolute top-6 left-4 hidden size-4 rounded-full border-2 border-primary bg-background md:block" />

                <div className="glass-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-md">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{exp.title}</h3>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-primary">
                        <Building2 className="size-3.5" />
                        {exp.company}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-3.5" />
                    {exp.location}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </MotionSection>
  );
}
