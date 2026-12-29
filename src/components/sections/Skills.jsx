"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import FilterTabs from "@/components/ui/FilterTabs";
import SkillCard from "@/components/skills/SkillCard";
import { skillTabs, filterableSkills } from "@/data/portfolio";

const filterOptions = skillTabs.map((tab) => ({
  ...tab,
  count:
    tab.id === "all"
      ? filterableSkills.length
      : filterableSkills.filter((skill) => skill.category === tab.id).length,
}));

export default function Skills() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredSkills =
    activeTab === "all"
      ? filterableSkills
      : filterableSkills.filter((s) => s.category === activeTab);

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-purple/[0.03] via-transparent to-accent/[0.02]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          label="SKILLS"
          title="Technical expertise"
          description="Explore my toolkit across the full stack — filter by category to dive deeper."
        />

        <FilterTabs
          label="Filter skills by category"
          options={filterOptions}
          value={activeTab}
          onChange={setActiveTab}
        />

        <motion.div
          layout
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredSkills.length === 0 && (
          <p className="py-12 text-center text-muted">
            No skills in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
