import React, { useState } from "react";
import { cn } from "../lib/utils";

const focusAreas = [
  "Generative AI (GenAI)",
  "Agentic AI & AI Agents",
  "RAG (Retrieval-Augmented Generation)",
  "LLM Integration & Vector Databases",
  "Full-Stack Development",
  "Backend & Microservices Architecture",
];

const skills = [
  // AI & GenAI
  { name: "Generative AI (GenAI)", level: 90, category: "ai" },
  { name: "Agentic AI & AI Agents", level: 88, category: "ai" },
  { name: "RAG Architecture", level: 92, category: "ai" },
  { name: "LLM Integration", level: 90, category: "ai" },
  { name: "Vector Databases", level: 85, category: "ai" },

  // Frontend
  { name: "React", level: 90, category: "frontend" },
  { name: "JavaScript", level: 90, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" },
  { name: "HTML/CSS", level: 95, category: "frontend" },

  // Backend & Architecture
  { name: "Node.js", level: 85, category: "backend" },
  { name: "Express", level: 80, category: "backend" },
  { name: "Microservices Architecture", level: 82, category: "backend" },
  { name: "MongoDB", level: 78, category: "backend" },
  { name: "SQL", level: 75, category: "backend" },

  // Tools
  { name: "Git/GitHub", level: 90, category: "tools" },
  { name: "VS Code", level: 95, category: "tools" },
];

const categories = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & GenAI" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & Microservices" },
  { id: "tools", label: "Tools" },
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          My <span className="text-primary">Skills</span>
        </h2>
        <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
          Core engineering focus areas and technical stack across AI systems and
          full-stack architecture.
        </p>

        {/* Core Focus Areas */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10 max-w-4xl mx-auto">
          {focusAreas.map((area) => (
            <span
              key={area}
              className="px-3.5 py-1.5 rounded-full border border-primary/30 bg-card/70 backdrop-blur-xs text-xs sm:text-sm font-medium text-foreground"
            >
              {area}
            </span>
          ))}
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 cursor-pointer text-sm font-medium",
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="bg-card p-6 rounded-lg shadow-xs card-hover border border-border/50"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
              </div>

              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: skill.level + "%" }}
                />
              </div>

              <div className="text-right mt-1">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
