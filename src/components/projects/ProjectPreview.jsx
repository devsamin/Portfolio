"use client";

import { useState } from "react";

export default function ProjectPreview({ project, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/25 to-surface-elevated px-6 text-center">
        <span className="text-balance text-2xl font-semibold tracking-tight text-white/90">
          {project.title}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/projects/${project.id}.jpg`}
      alt={`${project.title} preview`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover object-top ${className}`}
    />
  );
}
