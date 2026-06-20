"use client";

import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import Image from "next/image";

const projects = [
  {
    title: "Legacy Vault",
    description:
      "A decentralised digital-will dApp built on Starknet. Users assign trusted friends or family as recovery contacts so their on-chain assets stay safe no matter what happens — connecting wallets via Privy and executing inheritance logic through Cairo smart contracts.",
    tags: ["Privy", "Cairo", "Tailwind", "TypeScript"],
    github: "https://github.com/Unique-Ikeoluwa/AfterKey",
    live: "https://after-key-five.vercel.app/",
    featured: true,
    image: "/project-afterke.png",
  },
  {
    title: "Seven Hills Suites",
    description:
      "A full-stack apartment rental platform with separate user and admin dashboards. Renters can browse listings, book accommodations and leave reviews, while landlords manage properties, track bookings and view analytics — all backed by a Node.js/PostgreSQL API.",
    tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    github: "https://github.com/Unique-Ikeoluwa/SEVEN_HILLS_SUITES",
    live: "https://seven-hills-suites.vercel.app/",
    featured: true,
    image: "/project-rentals.png",
  },
  {
    title: "UniqueKeys",
    description:
      "A Web3 security landing page for a crypto asset-protection solution — \"stronger than your notebook, safer than your memory.\" Showcases key recovery, asset detection and breach-alert features with a bold dark UI and smooth animations.",
    tags: ["Next.js", "React", "Tailwind", "Vercel"],
    github: "https://github.com/Unique-Ikeoluwa/unique-keys",
    live: "https://unique-keys.vercel.app/",
    featured: false,
    image: "/project-uniqueke.png",
  },
  {
    title: "Cowrywise Clone",
    description:
      "A pixel-perfect clone of the Cowrywise fintech homepage, replicating its animated hero, savings/investment feature sections and responsive layout — built as a frontend engineering challenge to sharpen UI precision skills.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Recharts"],
    github: "https://github.com/Unique-Ikeoluwa/Cowrywise",
    live: "https://cowrywise-omega.vercel.app/",
    featured: false,
    image: "/project-cowrywis.png",
  },
  {
    title: "TaskChain",
    description:
      "An on-chain task manager deployed on Ethereum. Users connect their wallet, create tasks stored in a Solidity smart contract, and track active vs completed tasks — demonstrating full dApp integration with Ethers.js and a Next.js frontend.",
    tags: ["Solidity", "Next.js", "Ethers.js"],
    github: "https://github.com/Unique-Ikeoluwa/task-manager",
    live: "https://task-manager-gules-iota.vercel.app",
    featured: false,
    image: "/project-taskchains.png",
  },
];

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 px-6 bg-slate-50/60 dark:bg-slate-900/40">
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
            A selection from projects I&apos;ve worked on across fullstack and blockchain development.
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
              {/* Preview image */}
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                {/* Links overlay on hover */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-white transition-colors"
                    aria-label="GitHub"
                  >
                    <GitHubIcon size={14} /> Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-full bg-indigo-600/90 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-600 transition-colors"
                    aria-label="Live demo"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                </div>
              </div>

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
                      <GitHubIcon size={16} />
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
              className="group rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-800/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 overflow-hidden"
            >
              {/* Preview image */}
              <div className="relative h-36 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-white/90 p-2 text-slate-900 hover:bg-white transition-colors"
                    aria-label="GitHub"
                  >
                    <GitHubIcon size={14} />
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-indigo-600/90 p-2 text-white hover:bg-indigo-600 transition-colors"
                    aria-label="Live demo"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              <div className="p-5">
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
                      <GitHubIcon size={15} />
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
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
