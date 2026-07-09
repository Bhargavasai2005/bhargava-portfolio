import Image from "next/image";
import { Briefcase, GraduationCap, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

import { MotionSection } from "@/components/motion-wrapper";
import { SectionHeading } from "@/components/section-heading";
import { TechBackground } from "@/components/tech-background";
import { personalInfo } from "@/lib/data";

export function About() {
  return (
    <MotionSection id="about" className="relative overflow-hidden py-24">
      <TechBackground variant="section" />

      <div className="section-container relative">
        <SectionHeading
          label="About Me"
          title="Building Intelligent Systems"
          description="Passionate about applying AI and ML to solve real-world problems."
        />

        <div className="grid items-center gap-12 lg:grid-cols-5">
          <div className="relative mx-auto lg:col-span-2 lg:mx-0">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/20 via-blue-500/10 to-violet-600/15 blur-2xl" />

            <div className="relative">
              <div className="absolute -top-3 -right-3 z-10 rounded-lg border border-primary/30 bg-card/95 px-3 py-2 shadow-lg backdrop-blur-sm">
                <p className="font-mono text-[10px] text-muted-foreground uppercase">
                  Profile
                </p>
                <p className="text-sm font-semibold text-primary">AIML Developer</p>
              </div>

              <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-border/60 shadow-2xl">
                <Image
                  src="/profile.png"
                  alt={`${personalInfo.name} - Professional Photo`}
                  fill
                  sizes="(max-width: 1024px) 384px, 400px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-4 left-4 right-4 flex gap-2">
                <Link
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-border/60 bg-card/95 py-2.5 text-xs font-medium backdrop-blur-sm transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Linkedin className="size-3.5" />
                  LinkedIn
                </Link>
                <Link
                  href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(
                    "Let's Connect"
                  )}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-border/60 bg-card/95 py-2.5 text-xs font-medium backdrop-blur-sm transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Mail className="size-3.5" />
                  Email
                </Link>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-3">
            <p className="text-lg leading-relaxed text-muted-foreground">
              {personalInfo.summary}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass-card group p-5 transition-all hover:border-primary/30 hover:shadow-md">
                <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Briefcase className="size-5 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-semibold">Current Role</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  AIML Developer at NeXCen Global Pvt. Ltd.
                </p>
              </div>

              <div className="glass-card group p-5 transition-all hover:border-primary/30 hover:shadow-md">
                <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <GraduationCap className="size-5 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-semibold">Education</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  B.Tech in AI & Machine Learning (2025)
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                "Generative AI",
                "LLMs",
                "Python",
                "Machine Learning",
                "Prompt Engineering",
                "Data Analysis",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary/90"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
