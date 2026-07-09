"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";

import { MotionSection } from "@/components/motion-wrapper";
import { SectionHeading } from "@/components/section-heading";
import { TechBackground } from "@/components/tech-background";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { personalInfo } from "@/lib/data";

type FormStatus = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    // Capture the form element before any await — React clears
    // event.currentTarget once the handler yields, so it must be
    // saved synchronously rather than read again later.
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.error === "SERVICE_UNAVAILABLE") {
          throw new Error(
            `Form is not connected yet. Please email me directly at ${personalInfo.email}`
          );
        }
        throw new Error(data.error ?? "Failed to send message");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  }

  return (
    <MotionSection id="contact" className="relative overflow-hidden py-24">
      <TechBackground variant="subtle" />
      <div className="section-container relative">
        <SectionHeading
          label="Contact"
          title="Get In Touch"
          description="Have a project in mind or want to connect? Send me a message."
        />

        <div className="mx-auto grid max-w-4xl gap-10 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <div className="glass-card p-6">
              <h3 className="font-semibold">Contact Information</h3>
              <div className="mt-4 space-y-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="size-4 shrink-0 text-primary" />
                  {personalInfo.email}
                </a>
                <a
                  href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Phone className="size-4 shrink-0 text-primary" />
                  {personalInfo.phone}
                </a>
                <p className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin className="size-4 shrink-0 text-primary" />
                  {personalInfo.location}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Form submissions are delivered to my email inbox. You can also
              reach me directly via email or phone listed above.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass-card space-y-5 p-6 lg:col-span-3"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Your name"
                  required
                  disabled={status === "loading"}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  disabled={status === "loading"}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                name="subject"
                placeholder="Project inquiry"
                required
                disabled={status === "loading"}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Tell me about your project..."
                rows={5}
                required
                disabled={status === "loading"}
              />
            </div>

            {status === "success" && (
              <p className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                <CheckCircle2 className="size-4 shrink-0" />
                Thanks for reaching out — your message has been sent. I&apos;ll
                get back to you within 1-2 business days.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-destructive">{errorMessage}</p>
            )}

            <Button type="submit" size="lg" disabled={status === "loading"}>
              {status === "loading" ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="size-4" />
                  Send Message
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </MotionSection>
  );
}
