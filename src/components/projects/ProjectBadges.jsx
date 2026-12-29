const badge =
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium";

export default function ProjectBadges({ project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={`${badge} border-accent/30 bg-accent/10 text-accent-soft`}>
        {project.category}
      </span>
      {project.offline ? (
        <span className={`${badge} border-white/10 bg-white/[0.06] text-zinc-300`}>
          Completed
        </span>
      ) : (
        <span className={`${badge} border-accent/40 text-accent`}>Live</span>
      )}
      {project.featured && (
        <span className={`${badge} border-white/10 bg-white/[0.06] text-zinc-300`}>
          Featured
        </span>
      )}
    </div>
  );
}
