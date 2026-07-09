"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, Brain, Download, Mail, MapPin, Sparkles } from "lucide-react";

import { HeroVisual } from "@/components/hero-visual";
import { TechBackground } from "@/components/tech-background";
import { Button } from "@/components/ui/button";
import { personalInfo, siteConfig } from "@/lib/data";

const highlights = [
  { icon: Brain, label: "Machine Learning" },
  { icon: Sparkles, label: "Generative AI" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <TechBackground variant="hero" />

      <div className="section-container relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:text-left"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            Available for opportunities
          </div>

          <p className="mb-3 font-mono text-sm tracking-wider text-muted-foreground uppercase">
            AI · ML · LLM Engineer
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="gradient-text">
              {personalInfo.name.split(" ").slice(-2).join(" ")}
            </span>
          </h1>

          <p className="mt-3 text-xl font-medium text-primary sm:text-2xl">
            {personalInfo.title}
          </p>

          <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-muted-foreground lg:justify-start">
            <MapPin className="size-3.5" />
            {personalInfo.location}
          </p>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground lg:mx-0">
            Building intelligent systems with Machine Learning, Generative AI, and
            LLMs — from model pipelines to production-ready AI solutions.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            {highlights.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-lg border border-border/60 bg-card/60 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm"
              >
                <Icon className="size-3.5 text-primary" />
                {label}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Button asChild size="lg" className="shadow-lg shadow-primary/20">
              <Link href="#projects">View Projects</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={siteConfig.resumePath} download>
                <Download className="size-4" />
                Download Resume
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="#contact">
                <Mail className="size-4" />
                Contact
              </Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center"
        >
          <HeroVisual />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <Link
          href="#about"
          className="flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Scroll to about section"
        >
          <span className="text-xs">Scroll</span>
          <ArrowDown className="size-4 animate-bounce" />
        </Link>
      </motion.div>
    </section>
  );
}
