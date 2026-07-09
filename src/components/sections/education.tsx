import { Award, ExternalLink, GraduationCap, MapPin } from "lucide-react";
import Link from "next/link";

import {
  MotionSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion-wrapper";
import { SectionHeading } from "@/components/section-heading";
import { TechBackground } from "@/components/tech-background";
import { certifications, education } from "@/lib/data";

export function EducationSection() {
  return (
    <MotionSection id="education" className="relative overflow-hidden py-24">
      <TechBackground variant="section" />
      <div className="section-container relative">
        <SectionHeading
          label="Education & Certifications"
          title="Academic Background"
          description="Formal education and industry-recognized certifications."
        />

        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
              <GraduationCap className="size-5 text-primary" />
              Education
            </h3>
            <StaggerContainer className="space-y-4">
              {education.map((item) => (
                <StaggerItem key={item.degree}>
                  <div className="glass-card p-5">
                    <h4 className="font-medium leading-snug">{item.degree}</h4>
                    <p className="mt-2 text-sm text-primary">{item.institution}</p>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
                      <span>{item.period}</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="size-3" />
                        {item.location}
                      </span>
                      {item.cgpa && <span>CGPA: {item.cgpa}</span>}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <div>
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
              <Award className="size-5 text-primary" />
              Certifications
            </h3>
            <StaggerContainer className="space-y-4">
              {certifications.map((cert) => (
                <StaggerItem key={cert.name}>
                  <div className="glass-card p-5">
                    <h4 className="font-medium leading-snug">{cert.name}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {cert.date ? `${cert.issuer} · ${cert.date}` : cert.issuer}
                    </p>
                    {cert.url && (
                      <Link
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                      >
                        View Certificate
                        <ExternalLink className="size-3" />
                      </Link>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
