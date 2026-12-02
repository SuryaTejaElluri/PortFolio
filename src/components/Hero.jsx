import React, { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Code2,
  FileText,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
} from "lucide-react";
import { cn } from "../lib/utils";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/SuryaTejaElluri",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/surya-teja-elluri-a21362277/",
    icon: Linkedin,
  },
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/suryateja07e/",
    icon: Code2,
  },
  {
    name: "Email",
    href: "mailto:surya09e@gmail.com",
    icon: Mail,
  },
];

const coreStack = [
  "React",
  "JavaScript",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "MongoDB",
];

const Hero = () => {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-14 px-4 sm:px-6 lg:px-8"
    >
      {/* Subtle cosmic nebula depth layers while keeping StarBackground unobstructed */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden z-0"
      >
        <div className="absolute -top-24 right-[8%] h-80 w-80 sm:h-[420px] sm:w-[420px] rounded-full bg-primary/15 blur-[120px]" />
        <div className="absolute bottom-[10%] -left-20 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Intro & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Availability Pill */}
            <div className="opacity-0 animate-fade-in flex justify-center lg:justify-start">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-primary/25 bg-card/65 backdrop-blur-md text-xs sm:text-sm font-medium text-foreground/90 shadow-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>Available for Opportunities</span>
                <span className="text-muted-foreground/60">·</span>
                <span className="text-muted-foreground">Hyderabad, IN</span>
              </div>
            </div>

            {/* Role Eyebrow + Headline */}
            <div className="space-y-3 opacity-0 animate-fade-in-delay-1">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-primary font-medium">
                Software &amp; Full-Stack Web Developer
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
                Hi, I&apos;m{" "}
                <span className="text-gradient text-glow">Surya Teja</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-foreground/90 leading-snug">
                Turning ideas into clean, scalable web software.
              </p>
            </div>

            {/* Bio */}
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed opacity-0 animate-fade-in-delay-2">
              I build responsive, user-focused applications across the stack —
              combining thoughtful UI design, clean maintainable code, and a
              mindset of continuous improvement.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1 opacity-0 animate-fade-in-delay-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold shadow-[0_0_24px_-4px_hsl(var(--primary)/0.65)] hover:shadow-[0_0_32px_-2px_hsl(var(--primary)/0.85)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="https://drive.google.com/file/d/1FRpmhHhoBSGCJPG1O8UCiXydpqvjTc0A/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-card/60 backdrop-blur-md text-foreground font-medium hover:border-primary/60 hover:bg-primary/10 transition-all duration-300"
              >
                <FileText className="h-4 w-4 text-primary" />
                <span>Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                Let&apos;s Talk
              </a>
            </div>

            {/* Social Links & Core Stack */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 opacity-0 animate-fade-in-delay-4">
              <div className="flex items-center gap-2.5">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  const isExternal = item.href.startsWith("http");
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      aria-label={item.name}
                      title={item.name}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="p-2.5 rounded-full border border-border/80 bg-card/60 backdrop-blur-md text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>

              <span
                aria-hidden="true"
                className="hidden sm:block h-5 w-px bg-border"
              />

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5">
                {coreStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md border border-border/70 bg-card/50 backdrop-blur-xs font-mono text-[11px] text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Orbital Space Frame + Developer Console Card */}
          <div className="lg:col-span-5 relative flex items-center justify-center opacity-0 animate-fade-in-delay-2">
            {/* Orbital Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="relative h-[320px] w-[320px] sm:h-[400px] sm:w-[400px] rounded-full border border-primary/20 animate-orbit">
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-primary shadow-[0_0_14px_3px_hsl(var(--primary)/0.8)]" />
              </div>
              <div className="absolute h-[250px] w-[250px] sm:h-[310px] sm:w-[310px] rounded-full border border-dashed border-cyan-400/20 animate-orbit-reverse">
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_2px_rgba(34,211,238,0.75)]" />
              </div>
            </div>

            {/* Glassmorphism Telemetry / Code Card */}
            <div className="relative w-full max-w-md rounded-2xl border border-primary/25 bg-[#0a0f1e]/85 text-slate-100 backdrop-blur-xl shadow-[0_24px_64px_-16px_rgba(0,0,0,0.65)] overflow-hidden text-left">
              <div className="h-px w-full bg-linear-to-r from-transparent via-primary/70 to-transparent" />

              {/* Window Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.03]">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>

                {/* File Switcher Tabs */}
                <div className="flex items-center gap-1 rounded-lg bg-white/[0.06] p-0.5 font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={() => setActiveTab("profile")}
                    className={cn(
                      "px-2.5 py-1 rounded-md transition-colors cursor-pointer",
                      activeTab === "profile"
                        ? "bg-primary text-primary-foreground font-medium"
                        : "text-slate-400 hover:text-slate-100"
                    )}
                  >
                    profile.ts
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("stack")}
                    className={cn(
                      "px-2.5 py-1 rounded-md transition-colors cursor-pointer",
                      activeTab === "stack"
                        ? "bg-primary text-primary-foreground font-medium"
                        : "text-slate-400 hover:text-slate-100"
                    )}
                  >
                    stack.json
                  </button>
                </div>
              </div>

              {/* Code Body */}
              <div className="p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-6 min-h-[245px]">
                {activeTab === "profile" ? (
                  <pre className="overflow-x-auto text-slate-200">
                    <code>
                      <span className="text-violet-400">const</span>{" "}
                      <span className="text-cyan-300">developer</span>{" "}
                      <span className="text-slate-400">=</span> {"{\n"}
                      {"  "}
                      <span className="text-sky-300">name</span>:{" "}
                      <span className="text-emerald-300">
                        &quot;Surya Teja&quot;
                      </span>
                      ,{"\n"}
                      {"  "}
                      <span className="text-sky-300">role</span>:{" "}
                      <span className="text-emerald-300">
                        &quot;Software Developer&quot;
                      </span>
                      ,{"\n"}
                      {"  "}
                      <span className="text-sky-300">location</span>:{" "}
                      <span className="text-emerald-300">
                        &quot;Hyderabad, India&quot;
                      </span>
                      ,{"\n"}
                      {"  "}
                      <span className="text-sky-300">focus</span>: [
                      <span className="text-emerald-300">
                        &quot;Frontend UI&quot;
                      </span>
                      ,{" "}
                      <span className="text-emerald-300">
                        &quot;Full-Stack Apps&quot;
                      </span>
                      ],{"\n"}
                      {"  "}
                      <span className="text-sky-300">motto</span>:{" "}
                      <span className="text-emerald-300">
                        &quot;Code. Create. Improve.&quot;
                      </span>
                      ,{"\n"}
                      {"  "}
                      <span className="text-sky-300">openToWork</span>:{" "}
                      <span className="text-amber-300">true</span>
                      {"\n"}
                      {"}"};
                    </code>
                  </pre>
                ) : (
                  <pre className="overflow-x-auto text-slate-200">
                    <code>
                      {"{\n"}
                      {"  "}
                      <span className="text-sky-300">&quot;frontend&quot;</span>: [
                      <span className="text-emerald-300">&quot;React&quot;</span>
                      ,{" "}
                      <span className="text-emerald-300">
                        &quot;Tailwind CSS&quot;
                      </span>
                      ,{" "}
                      <span className="text-emerald-300">
                        &quot;JavaScript&quot;
                      </span>
                      ],{"\n"}
                      {"  "}
                      <span className="text-sky-300">&quot;backend&quot;</span>: [
                      <span className="text-emerald-300">
                        &quot;Node.js&quot;
                      </span>
                      ,{" "}
                      <span className="text-emerald-300">
                        &quot;Express&quot;
                      </span>
                      ,{" "}
                      <span className="text-emerald-300">
                        &quot;MongoDB&quot;
                      </span>
                      ,{" "}
                      <span className="text-emerald-300">&quot;SQL&quot;</span>
                      ],{"\n"}
                      {"  "}
                      <span className="text-sky-300">&quot;workflow&quot;</span>: [
                      <span className="text-emerald-300">
                        &quot;Git &amp; GitHub&quot;
                      </span>
                      ,{" "}
                      <span className="text-emerald-300">
                        &quot;Clean Code&quot;
                      </span>
                      ]{"\n"}
                      {"}"}
                    </code>
                  </pre>
                )}
              </div>

              {/* Telemetry Footer */}
              <div className="border-t border-white/10 bg-white/[0.03] px-5 py-3.5 flex items-center justify-between gap-3 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5 text-primary" />
                  Clean Architecture
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                  UI/UX Focused
                </span>
              </div>
            </div>

            {/* Subtle Floating Badge */}
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl border border-primary/30 bg-card/90 backdrop-blur-md shadow-lg absolute -bottom-4 right-2 lg:-right-2 animate-float">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span className="font-mono text-xs font-medium text-foreground">
                Code · Create · Improve
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="mt-12 lg:mt-0 lg:absolute lg:bottom-7 lg:left-1/2 lg:-translate-x-1/2 flex flex-col items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors z-10"
      >
        <span>Scroll</span>
        <ArrowDown className="h-4 w-4 text-primary animate-bounce" />
      </a>
    </section>
  );
};

export default Hero;
