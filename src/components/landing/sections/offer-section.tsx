"use client";

import { motion } from "framer-motion";
import { offerItems, offerPrice, offerSection } from "../landing-data";
import { useScrollReveal, useStaggerGridVariants } from "../landing-motion";
import { SectionTitle } from "../ui/section-title";
import { SignupCta } from "../ui/signup-cta";
import { sectionClass } from "./constants";

export function OfferSection() {
  const scrollReveal = useScrollReveal();
  const stagger = useStaggerGridVariants(0.08);

  return (
    <motion.section id="que-incluye" className={`${sectionClass} scroll-mt-16`} {...scrollReveal}>
      <SectionTitle
        eyebrow={offerSection.eyebrow}
        title={offerSection.title}
        subtitle={offerSection.subtitle}
      />

      <motion.div
        className="grid gap-5 sm:grid-cols-2"
        variants={stagger.container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
      >
        {offerItems.map((item) => (
          <motion.article
            key={item.title}
            variants={stagger.item}
            className="flex h-full flex-col rounded-2xl border border-zinc-800/90 bg-zinc-950/80 p-6"
          >
            <h3 className="text-lg font-semibold tracking-tight text-white">{item.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{item.body}</p>
          </motion.article>
        ))}
      </motion.div>

      <div className="mt-10 rounded-2xl border border-cyan-400/30 bg-cyan-500/[0.07] p-8 md:p-10">
        <p className="flex items-baseline gap-2">
          <span className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
            {offerPrice.amount}
          </span>
          <span className="text-base text-zinc-300">{offerPrice.period}</span>
        </p>
        <div className="mt-4 max-w-2xl space-y-2 text-sm text-zinc-300">
          {offerPrice.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <SignupCta className="mt-8" />

        <p className="mt-8 max-w-2xl border-t border-cyan-400/20 pt-6 text-sm text-zinc-400">
          {offerPrice.sayNo}
        </p>
      </div>
    </motion.section>
  );
}
