"use client";

import { motion } from "framer-motion";

const skillGroups = [
  {
    category: "Frontend",
    color: "indigo",
    skills: [
      { name: "React / Next.js", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind CSS", level: 95 },
      { name: "HTML & CSS", level: 97 },
    ],
  },
  {
    category: "Tools & Design",
    color: "violet",
    skills: [
      { name: "Figma", level: 85 },
      { name: "Git & GitHub", level: 90 },
      { name: "Framer Motion", level: 80 },
      { name: "Responsive Design", level: 93 },
    ],
  },
  {
    category: "Backend & Others",
    color: "pink",
    skills: [
      { name: "Node.js", level: 75 },
      { name: "REST APIs", level: 82 },
      { name: "PostgreSQL", level: 70 },
      { name: "Docker", level: 65 },
    ],
  },
];

const colorMap: Record<string, string> = {
  indigo: "bg-indigo-500",
  violet: "bg-violet-500",
  pink: "bg-pink-500",
};

const badgeColorMap: Record<string, string> = {
  indigo: "bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800",
  violet: "bg-violet-50 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800",
  pink: "bg-pink-50 dark:bg-pink-950/50 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-800",
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            What I work with
          </span>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Skills &amp; Technologies
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-slate-500 dark:text-slate-400">
            A snapshot of my technical toolkit — continuously expanding as I explore
            new tools and frameworks.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.15, duration: 0.6 }}
              className="rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-800/50 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="mb-6 flex items-center gap-3">
                <span
                  className={`inline-block h-2.5 w-2.5 rounded-full ${colorMap[group.color]}`}
                />
                <span
                  className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${badgeColorMap[group.color]}`}
                >
                  {group.category}
                </span>
              </div>

              <ul className="space-y-5">
                {group.skills.map((skill, si) => (
                  <li key={skill.name}>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {skill.name}
                      </span>
                      <span className="text-xs text-slate-400 dark:text-slate-500">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: gi * 0.15 + si * 0.07 + 0.3, duration: 0.8, ease: "easeOut" }}
                        className={`h-full rounded-full ${colorMap[group.color]}`}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
