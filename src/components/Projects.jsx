import { ExternalLink, Github } from "lucide-react";
import React from "react";

const projects = [
  {
    id: 1,
    title: "RevoGen — Hiring & Coding Test Platform",
    description:
      "A hiring platform for recruiters and candidates featuring resume screening, MCQ rounds, and proctored live coding tests.",
    image: "/projects/revogen.jpg",
    tags: ["Hiring Platform", "Coding Tests", "Resume AI"],
    demoUrl: "https://revo-gen.vercel.app/",
    githubUrl: "https://github.com/SuryaTejaElluri/RevoGen",
  },
  {
    id: 2,
    title: "MindVaultAI — Multi-User RAG Platform",
    description:
      "A production-grade, multi-user RAG (Retrieval-Augmented Generation) knowledge platform for uploading private documents and querying grounded citations.",
    image: "/projects/mindvault.png",
    tags: ["RAG", "Vector DB", "Multi-User AI"],
    demoUrl: "https://mind-vault-ai-sigma.vercel.app/",
    githubUrl: "https://github.com/SuryaTejaElluri/MindVaultAI",
  },
  {
    id: 3,
    title: "Weather App",
    description: "An app which can fetch both current and forecast weather.",
    image: "/projects/project1.png",
    tags: ["React", "TailwindCSS", "Supabase"],
    demoUrl: "https://suryatejaelluri.github.io/Weather-App/",
    githubUrl: "https://github.com/SuryaTejaElluri/Movies",
  },
  {
    id: 4,
    title: "A Movies App",
    description:
      "Know the trending movies and fetch and save your favourite movies.",
    image: "/projects/project2.png",
    tags: ["TypeScript", "TailwindCSS", "Next.js"],
    demoUrl: "https://movie-v001.netlify.app/",
    githubUrl: "https://github.com/SuryaTejaElluri/Movies",
  },
  {
    id: 5,
    title: "E-commerce Platform",
    description:
      "Full-featured e-commerce platform with user authentication and payment processing.",
    image: "/projects/project3.png",
    tags: ["React", "Node.js", "Stripe"],
    demoUrl: "#",
    githubUrl: "#",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          These are a few of my favorite projects — built with passion, purpose,
          and a lot of coffee. Each one reflects my growth as a developer and my
          love for solving real problems through code.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover flex flex-col border border-border/60"
            >
              <div className="h-48 overflow-hidden bg-background/50">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6 flex flex-col flex-1 text-left">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-medium border border-border/60 rounded-full bg-primary/15 text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-5 flex-1">
                  {project.description}
                </p>

                <div className="flex items-center space-x-4 pt-2 border-t border-border/50">
                  <a
                    href={project.demoUrl}
                    target={project.demoUrl !== "#" ? "_blank" : undefined}
                    rel={
                      project.demoUrl !== "#"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={`${project.title} live demo`}
                    className="text-foreground/80 hover:text-primary transition-colors duration-300"
                  >
                    <ExternalLink size={20} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target={project.githubUrl !== "#" ? "_blank" : undefined}
                    rel={
                      project.githubUrl !== "#"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={`${project.title} GitHub repository`}
                    className="text-foreground/80 hover:text-primary transition-colors duration-300"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
