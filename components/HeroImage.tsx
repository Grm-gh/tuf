"use client";

import { format } from "date-fns";
import { motion } from "framer-motion";
import Image from "next/image";
import { useTheme } from "@/hooks/useTheme";

const MONTH_IMAGES = {
  0: "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=1600&auto=format&fit=crop",
  1: "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=1600&auto=format&fit=crop",
  2: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1600&auto=format&fit=crop",
  3: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1600&auto=format&fit=crop",
  4: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1600&auto=format&fit=crop",
  5: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1600&auto=format&fit=crop",
  6: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1600&auto=format&fit=crop",
  7: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1600&auto=format&fit=crop",
  8: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=1600&auto=format&fit=crop",
  9: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=1600&auto=format&fit=crop",
  10: "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=1600&auto=format&fit=crop",
  11: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=1600&auto=format&fit=crop",
} as const;

const FLOATING_ACCENTS: Array<{
  className: string;
  animate: {
    x: number[];
    y: number[];
    scale: number[];
    opacity: number[];
  };
  transition: {
    duration: number;
    repeat: number;
    ease: "easeInOut";
  };
}> = [
  {
    className:
      "absolute -left-12 top-[-18%] h-40 w-40 rounded-full bg-cyan-300/28 blur-3xl sm:h-56 sm:w-56",
    animate: {
      x: [0, 22, -8, 0],
      y: [0, 18, 30, 0],
      scale: [1, 1.08, 0.94, 1],
      opacity: [0.35, 0.55, 0.28, 0.35],
    },
    transition: { duration: 18, repeat: Infinity, ease: "easeInOut" },
  },
  {
    className:
      "absolute right-[-10%] top-10 h-44 w-44 rounded-full bg-amber-200/20 blur-3xl sm:h-64 sm:w-64",
    animate: {
      x: [0, -18, 8, 0],
      y: [0, -12, 18, 0],
      scale: [1, 0.92, 1.06, 1],
      opacity: [0.2, 0.42, 0.24, 0.2],
    },
    transition: { duration: 20, repeat: Infinity, ease: "easeInOut" },
  },
  {
    className:
      "absolute bottom-6 left-[14%] h-36 w-36 rounded-full bg-sky-200/18 blur-3xl sm:h-52 sm:w-52",
    animate: {
      x: [0, 10, -14, 0],
      y: [0, -20, 10, 0],
      scale: [0.95, 1.06, 1, 0.95],
      opacity: [0.16, 0.32, 0.2, 0.16],
    },
    transition: { duration: 16, repeat: Infinity, ease: "easeInOut" },
  },
];

const BLUE_FOOTER_CLIP =
  "polygon(0% 38%, 28% 18%, 48% 42%, 72% 6%, 100% 32%, 100% 100%, 0% 100%)";

export default function HeroImage({ currentDate }: { currentDate: Date }) {
  const monthIndex = currentDate.getMonth();
  const heroSrc = MONTH_IMAGES[monthIndex as keyof typeof MONTH_IMAGES];
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${
        isDark ? "bg-[#09111f]" : "bg-slate-100"
      }`}
    >
      <div
        className={`relative aspect-[16/12] h-full min-h-[340px] w-full ${
          isDark
            ? "bg-[radial-gradient(circle_at_top_left,_rgba(103,232,249,0.16),_transparent_34%),radial-gradient(circle_at_85%_18%,_rgba(250,204,21,0.16),_transparent_24%),linear-gradient(135deg,_#07101d_0%,_#10233f_48%,_#17375f_100%)]"
            : "bg-[linear-gradient(135deg,rgba(248,250,252,0.94),rgba(219,234,254,0.9),rgba(207,250,254,0.9))]"
        }`}
      >
        {FLOATING_ACCENTS.map((accent) => (
          <motion.div
            key={accent.className}
            className={`pointer-events-none ${accent.className}`}
            animate={accent.animate}
            transition={accent.transition}
          />
        ))}

        <motion.div
          className="pointer-events-none absolute inset-x-[-10%] top-[18%] h-24 rotate-[-7deg] bg-white/10 blur-3xl"
          animate={{ x: ["-2%", "4%", "-2%"], opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-50"
          animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0))",
          }}
        />

        <Image
          key={monthIndex}
          src={heroSrc}
          alt={`Calendar hero photograph for ${format(currentDate, "MMMM")}`}
          fill
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, (max-width: 1280px) 80vw, 70vw"
          className={`object-cover object-center ${
            isDark ? "opacity-72 mix-blend-screen" : "opacity-58 saturate-[1.05]"
          }`}
        />

        <div
          className={`absolute inset-0 ${
            isDark
              ? "bg-gradient-to-b from-slate-950/10 via-slate-950/5 to-slate-950/65"
              : "bg-gradient-to-b from-white/5 via-white/10 to-slate-200/30"
          }`}
        />
        <div
          className={`absolute inset-0 ${
            isDark
              ? "bg-[linear-gradient(135deg,rgba(7,16,29,0.08)_0%,rgba(7,16,29,0.32)_45%,rgba(7,16,29,0.82)_100%)]"
              : "bg-[linear-gradient(135deg,rgba(248,250,252,0.14)_0%,rgba(248,250,252,0.24)_45%,rgba(255,255,255,0.58)_100%)]"
          }`}
        />

        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 ${
            isDark
              ? "bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-700"
              : "bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-400"
          }`}
          style={{ clipPath: BLUE_FOOTER_CLIP }}
          aria-hidden
        />

        <div className="absolute inset-x-0 top-0 z-10 px-5 pt-5 sm:px-7 md:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className={`max-w-[38rem] rounded-[2rem] border ${
              isDark
                ? "border-white/15 bg-slate-950/72"
                : "border-white/70 bg-white/72"
            } px-5 py-5 shadow-[0_32px_90px_rgba(15,23,42,0.3)] backdrop-blur-2xl sm:px-6 sm:py-6`}
          >
            <p
              className={`text-xs uppercase tracking-[0.34em] ${
                isDark ? "text-cyan-100/80" : "text-slate-600"
              }`}
            >
              Wall Calendar {currentDate.getFullYear()}
            </p>
            <h1
              className={`mt-4 text-[clamp(2rem,5vw,4rem)] font-black uppercase leading-tight tracking-[0.18em] ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              {format(currentDate, "MMMM")}
            </h1>
            <p
              className={`mt-4 max-w-xl text-sm leading-6 ${
                isDark ? "text-slate-200" : "text-slate-700"
              } sm:text-base`}
            >
              Shape the rhythm of the month with a calendar that feels like a desk
              object, not a spreadsheet.
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-10 flex items-end justify-between gap-4 px-5 pb-4 sm:px-7 sm:pb-5 md:px-8 md:pb-6 lg:px-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
            className={`max-w-[18rem] text-xs font-medium uppercase tracking-[0.24em] ${
              isDark ? "text-white/70" : "text-slate-600/70"
            } sm:text-sm`}
          >
            Mark dates. Capture notes. Keep the month in motion.
          </motion.p>
        </div>
      </div>
    </div>
  );
}
