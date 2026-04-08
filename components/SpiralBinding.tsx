/** Modern metallic spiral wire binding for the wall calendar */
export default function SpiralBinding() {
  const rings = 14;

  return (
    <div
      className="flex justify-center gap-1 overflow-x-auto border-b border-slate-200/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(226,232,240,0.95)_52%,rgba(203,213,225,0.95))] px-2 py-3 shadow-[inset_0_-1px_0_rgba(255,255,255,0.65)] dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(51,65,85,0.95),rgba(30,41,59,0.95)_52%,rgba(15,23,42,0.95))] sm:gap-[4px] sm:px-4 md:px-6"
      aria-hidden
    >
      {Array.from({ length: rings }).map((_, i) => (
        <div
          key={i}
          className="h-5 w-[7px] shrink-0 rounded-full bg-[linear-gradient(180deg,#ffffff,#cbd5e1_42%,#64748b)] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_4px_rgba(15,23,42,0.25)] ring-1 ring-slate-400/50 dark:bg-[linear-gradient(180deg,#cbd5e1,#94a3b8_42%,#0f172a)] dark:ring-slate-500/50 sm:h-6 sm:w-2"
        />
      ))}
    </div>
  );
}
