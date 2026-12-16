"use client";

import { motion } from "framer-motion";
import { proofCases, proofNote, proofSection } from "../landing-data";
import { useScrollReveal, useStaggerGridVariants } from "../landing-motion";
import { SectionTitle } from "../ui/section-title";
import { SignupCta } from "../ui/signup-cta";
import { sectionClass } from "./constants";

export function ProofSection() {
  const scrollReveal = useScrollReveal();
  const stagger = useStaggerGridVariants(0.09);

  return (
    <motion.section className={sectionClass} {...scrollReveal}>
      <SectionTitle
        eyebrow={proofSection.eyebrow}
        title={proofSection.title}
        subtitle={proofSection.subtitle}
      />

      <div className="max-w-2xl space-y-5 text-base leading-[1.75] text-zinc-300 md:text-[1.0625rem]">
        {proofNote.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <SignupCta className="mt-10" />

      {proofCases.length > 0 ? (
        <motion.div
          className="mt-12 grid gap-5 md:grid-cols-3"
          variants={stagger.container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {proofCases.map((proofCase) => (
            <motion.article
              key={proofCase.name}
              variants={stagger.item}
              className="flex h-full flex-col rounded-2xl border border-zinc-800/90 bg-zinc-950/80 p-6"
            >
              <p className="text-lg font-semibold leading-snug tracking-tight text-white">
                {proofCase.result}
              </p>
              <p className="mt-4 text-sm text-zinc-400">
                <span className="text-zinc-200">{proofCase.name}</span> · {proofCase.role}
              </p>
            </motion.article>
          ))}
        </motion.div>
      ) : null}
    </motion.section>
  );
}
