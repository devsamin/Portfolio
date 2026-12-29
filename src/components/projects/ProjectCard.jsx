"use client";

import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import ProjectBadges from "@/components/projects/ProjectBadges";
import ProjectPreview from "@/components/projects/ProjectPreview";

const MAX_TECH = 3;

export default function ProjectCard({ project, index, onViewDetails }) {
  // Leave room for the "+N" count so it stays on the same line.
  const shownTech = project.tech.slice(
    0,
    project.tech.length > MAX_TECH ? MAX_TECH - 1 : MAX_TECH,
  );
  const hiddenTech = project.tech.length - shownTech.length;
  const preview = (
    <ProjectPreview
      project={project}
      className="transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group flex flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-surface transition-[border-color,box-shadow] duration-300 hover:border-white/[0.18] hover:shadow-2xl hover:shadow-black/60"
    >
      <div className="aspect-[16/10] overflow-hidden border-b border-white/[0.08] bg-surface-elevated">
        {project.offline ? (
          preview
        ) : (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live site`}
            className="block h-full"
          >
            {preview}
          </a>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <ProjectBadges project={project} />

        <h3 className="mt-3 text-lg font-semibold leading-snug text-white">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {shownTech.map((tech) => (
            <li
              key={tech}
              className="rounded-md bg-white/[0.06] px-2 py-1 text-xs font-medium text-zinc-300"
            >
              {tech}
            </li>
          ))}
          {hiddenTech > 0 && (
            <li className="px-1 py-1 text-xs font-medium text-zinc-400">
              +{hiddenTech}
            </li>
          )}
        </ul>

        <div className="mt-4 flex gap-2.5 border-t border-white/[0.08] pt-4">
          <button
            type="button"
            onClick={() => onViewDetails(project)}
            aria-label={`View details of ${project.title}`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent/15 px-4 py-2 text-sm font-semibold text-accent-soft transition-colors hover:bg-accent/25 hover:text-white"
          >
            View details
            <ArrowRight size={16} />
          </button>
          {!project.offline && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live site`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <ExternalLink size={15} />
              Live
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
