import { Bot, Code, Server } from "lucide-react";
import React from "react";

const About = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h3 className="text-2xl font-semibold">
              AI Engineer &amp; Full-Stack Developer
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              I design and build production-ready AI systems and full-stack web
              platforms — from Generative AI and autonomous AI agents to
              Retrieval-Augmented Generation (RAG) pipelines backed by vector
              databases.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Pairing modern frontend craft with resilient backend and
              microservices architecture, my goal is to turn complex AI
              capabilities into reliable, user-friendly software that solves
              real-world problems.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
              <a href="#contact" className="cosmic-button">
                Get in touch
              </a>
              <a
                href="https://drive.google.com/file/d/1FRpmhHhoBSGCJPG1O8UCiXydpqvjTc0A/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Bot className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    GenAI, Agentic AI &amp; RAG
                  </h4>
                  <p className="text-muted-foreground text-sm mt-1">
                    Engineering LLM integrations, multi-step AI agents, and
                    grounded RAG knowledge platforms powered by vector databases.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Full-Stack Development
                  </h4>
                  <p className="text-muted-foreground text-sm mt-1">
                    Building responsive, intuitive interfaces and end-to-end
                    applications with React, Tailwind CSS, and modern web APIs.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Server className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Backend &amp; Microservices Architecture
                  </h4>
                  <p className="text-muted-foreground text-sm mt-1">
                    Designing scalable Node.js services, clean REST APIs, and
                    modular data pipelines built for production workloads.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
