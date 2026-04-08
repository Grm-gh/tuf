import Calendar from "@/components/Calendar";

export default function Home() {
  return (
    <main className="relative min-h-[100dvh] overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.95),_rgba(236,245,255,0.92)_34%,_rgba(224,234,255,0.86)_60%,_rgba(213,226,244,0.82)_100%)] text-slate-900 transition-colors duration-300 dark:bg-[radial-gradient(circle_at_top_left,_rgba(28,42,68,0.94),_rgba(11,18,32,0.98)_40%,_rgba(3,8,20,1)_100%)] dark:text-slate-100">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-white/65 blur-3xl dark:bg-cyan-400/10" />
        <div className="absolute right-[-5%] top-[12%] h-96 w-96 rounded-full bg-sky-200/55 blur-3xl dark:bg-blue-500/10" />
        <div className="absolute bottom-[-10%] left-[18%] h-80 w-80 rounded-full bg-indigo-200/45 blur-3xl dark:bg-fuchsia-500/10" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:72px_72px] opacity-40 dark:bg-[linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)] dark:opacity-100" />
      </div>

      <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-[1500px] items-center justify-center px-4 py-6 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="w-full animate-fade-in">
          <Calendar />
        </div>
      </div>
    </main>
  );
}
