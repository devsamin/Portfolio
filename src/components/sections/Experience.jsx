"use client";

import { useRef } from "react";
import { motion, MotionConfig, useScroll } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { timeline } from "@/data/portfolio";

const typeConfig = {
  education: { label: "Education", icon: GraduationCap },
  experience: { label: "Experience", icon: Briefcase },
};

function TimelineItem({ item, flipped }) {
  const { label, icon: Icon } = typeConfig[item.type] || typeConfig.experience;

  return (
    <li className="relative pl-14 md:grid md:grid-cols-2 md:gap-x-20 md:pl-0 lg:gap-x-28">
      {/* Lights up as the filled part of the line reaches it */}
      <motion.span
        aria-hidden="true"
        initial={{
          backgroundColor: "#18181b",
          borderColor: "#3f3f46",
          color: "#a1a1aa",
        }}
        whileInView={{
          backgroundColor: "#2563eb",
          borderColor: "#60a5fa",
          color: "#ffffff",
        }}
        viewport={{ margin: "99999px 0px -50% 0px" }}
        transition={{ duration: 0.3 }}
        className="absolute left-0 top-0 z-10 flex h-9 w-9 items-center justify-center rounded-full border ring-8 ring-background md:left-1/2 md:top-1/2 lg:h-11 lg:w-11 md:-translate-x-1/2 md:-translate-y-1/2"
      >
        <Icon className="h-4 w-4 lg:h-5 lg:w-5" strokeWidth={1.75} />
      </motion.span>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`rounded-lg border border-white/[0.08] bg-surface p-5 transition-colors duration-300 hover:border-white/[0.18] lg:p-7 ${
          flipped ? "" : "md:col-start-2"
        }`}
      >
        <p className="text-sm text-zinc-400">{label}</p>
        <p className="mt-1 text-balance text-xl font-semibold tracking-tight text-accent-soft lg:text-[28px] lg:leading-9">
          {item.period}
        </p>
        <h3 className="mt-4 text-lg font-semibold text-white lg:text-xl">
          {item.title}
        </h3>
        <p className="mt-1 text-zinc-300">{item.organization}</p>
        <p className="mt-4 text-pretty text-sm leading-relaxed text-zinc-400 lg:text-[15px]">
          {item.description}
        </p>
      </motion.div>
    </li>
  );
}

export default function Experience() {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start center", "end center"],
  });

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="EXPERIENCE"
          title="Education & journey"
          description="My academic foundation and hands-on experience building real-world applications."
        />

        <MotionConfig reducedMotion="user">
          <div ref={trackRef} className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-[18px] w-px bg-white/[0.12] md:left-1/2 md:-translate-x-1/2"
            >
              <motion.div
                style={{ scaleY: scrollYProgress }}
                className="h-full w-full origin-top bg-accent"
              />
            </div>

            <ol className="space-y-14 md:space-y-16 md:py-10">
              {timeline.map((item, index) => (
                <TimelineItem
                  key={`${item.title}-${item.organization}`}
                  item={item}
                  flipped={index % 2 === 1}
                />
              ))}
            </ol>
          </div>
        </MotionConfig>
      </div>
    </section>
  );
}
