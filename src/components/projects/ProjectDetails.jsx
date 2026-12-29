"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import ProjectBadges from "@/components/projects/ProjectBadges";
import ProjectPreview from "@/components/projects/ProjectPreview";

export default function ProjectDetails({ project, onClose }) {
  const dialogRef = useRef(null);
  // Closing natively returns focus to the button that opened the dialog.
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const dialog = dialogRef.current;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;

    if (!dialog.open) dialog.showModal();
    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-details-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-lg border border-white/[0.12] bg-surface text-zinc-100 shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <div className="relative">
        <button
          type="button"
          onClick={close}
          aria-label="Close details"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white transition-colors hover:bg-black"
        >
          <X size={18} />
        </button>

        <div className="aspect-[16/10] overflow-hidden md:aspect-[2/1] border-b border-white/[0.08] bg-surface-elevated">
          <ProjectPreview project={project} />
        </div>

        <div className="p-6 md:p-8">
          <ProjectBadges project={project} />
          <h2
            id="project-details-title"
            className="mt-4 text-2xl font-semibold tracking-tight text-white"
          >
            {project.title}
          </h2>
          <p className="mt-3 leading-relaxed text-zinc-300">
            {project.description}
          </p>

          <h3 className="mt-6 text-sm font-semibold text-white">Built with</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-white/[0.06] px-2.5 py-1 text-sm text-zinc-300"
              >
                {tech}
              </li>
            ))}
          </ul>

          {project.clientProject && (
            <p className="mt-6 rounded-xl bg-white/[0.04] p-4 text-sm leading-relaxed text-zinc-400">
              This project was developed by me for a client while working with a
              company. The source code is maintained in the company&apos;s GitHub
              repository and is not part of my personal GitHub profile.
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3 border-t border-white/[0.08] pt-6">
            {!project.offline && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
              >
                <ExternalLink size={16} />
                Open live site
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                <Github size={16} />
                Source code
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
