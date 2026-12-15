"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  type ProblemSymptom,
  type ProblemTruth,
  problemSection,
  problemSymptoms,
  problemSymptomsLead,
  problemTruths,
} from "../landing-data";
import { useScrollReveal, useStaggerGridVariants } from "../landing-motion";
import { SectionTitle } from "../ui/section-title";
import { sectionClass } from "./constants";

const cardTheme = {
  card: "border-zinc-800/90 bg-zinc-950/80",
  hover: "hover:border-cyan-400/35 hover:shadow-cyan-950/25",
  topLine: "from-transparent via-cyan-400/55 to-transparent",
  orb: "bg-cyan-500/12",
  icon: "border-cyan-400/25 bg-cyan-400/10",
} as const;

function TruthItem({
  truth,
  variants,
  isLast,
}: {
  truth: ProblemTruth;
  variants: ReturnType<typeof useStaggerGridVariants>["item"];
  isLast: boolean;
}) {
  return (
    <motion.div
      variants={variants}
      className={`flex flex-col gap-x-8 gap-y-2 md:flex-row ${isLast ? "" : "pb-10 md:pb-14"}`}
    >
      <span
        className="shrink-0 select-none text-5xl font-extrabold leading-none tracking-tighter text-zinc-700/60 md:text-6xl"
        aria-hidden
      >
        {truth.step}
      </span>
      <div className="flex max-w-xl flex-col gap-2">
        <h3 className="text-xl font-bold leading-snug tracking-tight text-white md:text-2xl">
          {truth.hook}
        </h3>
        <p className="text-base leading-relaxed text-zinc-400 md:text-lg">{truth.body}</p>
      </div>
    </motion.div>
  );
}

function SymptomCard({
  symptom,
  variants,
  reduceMotion,
}: {
  symptom: ProblemSymptom;
  variants: ReturnType<typeof useStaggerGridVariants>["item"];
  reduceMotion: boolean | null;
}) {
  return (
    <motion.article
      variants={variants}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 transition-colors duration-300 ${cardTheme.card} ${cardTheme.hover}`}
    >
      <div
        className={`pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r ${cardTheme.topLine}`}
      />
      <div
        className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl transition-opacity duration-300 ${cardTheme.orb} opacity-50 group-hover:opacity-90`}
      />
      <div className="relative flex items-center gap-3">
        <span
          className={`inline-flex shrink-0 rounded-lg border px-3 py-2 text-xl leading-none ${cardTheme.icon}`}
        >
          {symptom.icon}
        </span>
      </div>
      <h3 className="relative mt-5 text-lg font-semibold tracking-tight text-white">
        {symptom.title}
      </h3>
      <p className="relative mt-3 flex-1 text-sm leading-relaxed text-zinc-400 group-hover:text-zinc-300">
        {symptom.body}
      </p>
    </motion.article>
  );
}

export function ProblemSection() {
  const scrollReveal = useScrollReveal();
  const truthStagger = useStaggerGridVariants(0.13);
  const symptomStagger = useStaggerGridVariants(0.08);
  const reduce = useReducedMotion();

  return (
    <motion.section className={sectionClass} {...scrollReveal}>
      <SectionTitle
        eyebrow={problemSection.eyebrow}
        title={problemSection.title}
        subtitle={problemSection.subtitle}
      />

      <motion.div
        className="flex flex-col"
        variants={truthStagger.container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
      >
        {problemTruths.map((truth, i) => (
          <TruthItem
            key={truth.step}
            truth={truth}
            variants={truthStagger.item}
            isLast={i === problemTruths.length - 1}
          />
        ))}
      </motion.div>

      <p className="mb-8 mt-16 max-w-2xl text-base text-zinc-300 md:text-lg">
        {problemSymptomsLead}
      </p>

      <motion.div
        className="grid gap-5 sm:grid-cols-2"
        variants={symptomStagger.container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
      >
        {problemSymptoms.map((symptom) => (
          <SymptomCard
            key={symptom.title}
            symptom={symptom}
            variants={symptomStagger.item}
            reduceMotion={reduce}
          />
        ))}
      </motion.div>
    </motion.section>
  );
}
