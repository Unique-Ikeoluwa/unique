"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Star } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Dashboard",
    description:
      "A full-featured admin dashboard for managing products, orders, and analytics. Built with Next.js, Tailwind CSS, and Recharts.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Recharts"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    title: "AI Writing Assistant",
    description:
      "A browser extension that uses the Claude API to help users improve their writing with real-time suggestions and rewrites.",
    tags: ["React", "Claude API", "Chrome Extension", "OpenAI"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
    gradient: "from-violet-500 to-pink-600",
  },
  {
    title: "Portfolio v1",
    description:
      "My first developer portfolio — a minimalist static site showcasing my early projects and skills. Served as the foundation for this version.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
    gradient: "from-pink-500 to-rose-600",
  },
  {
    title: "Task Management App",
    description:
      "A Kanban-style task manager with drag-and-drop support, labels, due dates, and team collaboration features.",
    tags: ["React", "DnD Kit", "Zustand", "Supabase"],
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    title: "Weather Widget",
    description:
      "A sleek, embeddable weather widget that uses geolocation and the OpenWeatherMap API to show real-time conditions.",
    tags: ["React", "OpenWeatherMap", "Geolocation"],
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    title: "Dev Blog",
    description:
      "A MDX-powered blog where I write about frontend development, design systems, and lessons learned building products.",
    tags: ["Next.js", "MDX", "Tailwind", "Vercel"],
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
    gradient: "from-amber-500 to-orange-600",
  },
];

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="py-24 px-6 bg-slate-50/60 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            What I&apos;ve built
          </span>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Featured Projects
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-slate-500 dark:text-slate-400">
            A selection of projects I&apos;m proud of — from side experiments to
            production-ready products.
          </p>
        </motion.div>

        {/* Featured projects */}
        <div className="mb-10 grid gap-8 md:grid-cols-2">
          {featured.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-800/50 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Gradient header */}
              <div className={`h-2 w-full bg-gradient-to-r ${project.gradient}`} />

              <div className="p-6">
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <Star size={14} className="text-amber-400 fill-amber-400" />
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
                      aria-label="GitHub"
                    >
                      <Github size={16} />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                      aria-label="Live demo"
                    >
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>

                <p className="mb-4 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-100 dark:bg-slate-700 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other projects grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 + 0.2, duration: 0.5 }}
              className="group rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-800/50 p-5 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className={`mb-3 h-1 w-12 rounded-full bg-gradient-to-r ${project.gradient}`} />

              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-white">{project.title}</h3>
                <div className="flex gap-1.5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
                    aria-label="GitHub"
                  >
                    <Github size={15} />
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    aria-label="Live demo"
                  >
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>

              <p className="mb-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 dark:bg-slate-700 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
