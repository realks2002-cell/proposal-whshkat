"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects, CATEGORY_MAP, categoryKeys } from "@/lib/projects";
import { ProjectCard } from "./project-card";

export function WorkGallery() {
  const [cat, setCat] = useState("all");
  const filtered = projects.filter(
    (p) => cat === "all" || categoryKeys(p).includes(cat),
  );

  return (
    <div>
      {/* section tabs */}
      <div className="flex flex-wrap items-end gap-x-6 gap-y-1 border-b border-ink">
        {CATEGORY_MAP.map((c) => {
          const count =
            c.key === "all"
              ? projects.length
              : projects.filter((p) => categoryKeys(p).includes(c.key)).length;
          if (count === 0) return null;
          const active = cat === c.key;
          return (
            <button
              key={c.key}
              onClick={() => setCat(c.key)}
              className={`relative -mb-px pb-2.5 font-sans text-[13px] font-semibold uppercase tracking-wide transition-colors ${
                active ? "text-ink" : "text-faint hover:text-ink"
              }`}
            >
              {c.label}
              <span className="ml-1 align-super text-[9px] text-accent">{count}</span>
              {active && <span className="absolute inset-x-0 -bottom-px h-[2px] bg-accent" />}
            </button>
          );
        })}
      </div>

      {/* article grid */}
      <motion.div
        layout
        className="mt-9 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((p, i) => (
          <motion.div
            key={p.id}
            layout
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: Math.min(i * 0.03, 0.24), ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-line pt-5 lg:[&:not(:nth-child(3n+1))]:border-l lg:[&:not(:nth-child(3n+1))]:border-line lg:[&:not(:nth-child(3n+1))]:pl-7"
          >
            <ProjectCard p={p} priority={i < 9} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
