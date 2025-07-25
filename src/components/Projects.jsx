import { ExternalLink, Github } from 'lucide-react';
import React from 'react'


const projects = [
  {
    id: 1,
    title: "Weather App ",
    description: "An app which can fetch both current and forecast weather.",
    image: "/projects/project1.png",
    tags: ["React", "TailwindCSS", "Supabase"],
    demoUrl: "https://suryatejaelluri.github.io/Weather-App/",
    githubUrl: "https://github.com/SuryaTejaElluri/Movies",
  },
  {
    id: 2,
    title: "A Movies App",
    description:
      "Know the trending movies and fetch and save your favourite movies",
    image: "/projects/project2.png",
    tags: ["TypeScript", "TailwindCSS", "Next.js"],
    demoUrl: "https://movie-v001.netlify.app/",
    githubUrl: "https://github.com/SuryaTejaElluri/Movies",
  },
  {
    id: 3,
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
    <section id= "section" className="py-24 px-4 relative">
    <div className="container mx-auto max-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Featured <span className="text-primary"> Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            These are a few of my favorite projects — built with passion, purpose, and lot of coffee ☕.
             Each one reflects my growth as a developer and my love for solving real problems through code.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" >
            {projects.map((project , key) => (
                <div  key={key} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"> 
                <div className="h-48 overflow-hidden"> 
                    <img 
                     src={project.image}
                     alt = {project.name}
                     className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </div>
                <div className="p-6"> 
                    <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag) =>(
                            <span className="px-2 py-1 text-xs font-medium border rounded-full bg-primary text-secondary-foreground" >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="flex justify-between items-center"> 
                    <div className="flex space-x-3 m-2"> 
                        <a href={project.demoUrl} className="text-foreground/80 hover:text-primary transition-colors duration-300">
                        <ExternalLink />
                        </a>
                        <a href= {project.githubUrl} className="text-foreground/80 hover-text-primary transition-colors duration-300">
                        <Github />
                        </a>
                    </div>
                </div>
                </div>

            ))}
        </div>
    </div>
    </section>
  )
}

export default Projects
