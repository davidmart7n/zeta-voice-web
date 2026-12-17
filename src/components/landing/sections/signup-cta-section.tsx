"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId } from "react";
import { appUrl, signupCta, signupClose } from "../landing-data";
import { easeOut, useScrollReveal } from "../landing-motion";
import { MotionButton } from "../ui/motion-button";
import { sectionClass } from "./constants";

/*
 * NEWSLETTER OCULTA POR AHORA.
 *
 * La escondemos porque todavia no la tenemos activa: no hay secuencia de
 * correos detras, asi que pedir el email seria prometer algo que hoy no
 * llega. En cuanto este en marcha, se descomenta este bloque y se vuelve a
 * renderizar <NewsletterFallback /> al final de SignupCtaSection (ver el
 * comentario de ahi abajo).
 *
 * Al descomentar hay que restaurar tambien estos imports:
 *   import { useId, useState } from "react";
 *   import { appUrl, microcopy, newsletter, signupCta, signupClose } from "../landing-data";
 *
 * El texto (newsletter, microcopy) sigue vivo en landing-data.ts.
 * El endpoint /api/subscribe no se toca.
 */
/*
type Status = "idle" | "loading" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function NewsletterFallback() {
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setStatus("error");
      setErrorMsg("Ese correo no parece válido. Intenta de nuevo.");
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, source: "landing-email" }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || data.ok !== true) {
        throw new Error(data.error ?? "No se pudo completar el alta.");
      }
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Algo falló. Inténtalo otra vez.");
    }
  }

  return (
    <div id="apuntarme" className="mt-12 scroll-mt-16 border-t border-zinc-800/80 pt-8">
      <h3 className="text-base font-semibold tracking-tight text-zinc-200">
        {newsletter.title}
      </h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">{newsletter.body}</p>

      {status === "success" ? (
        <p role="status" className="mt-5 text-sm text-emerald-300">
          Hecho. Estás en la lista. Aún no está en marcha: recibirás el primero en los próximos
          días.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 max-w-lg space-y-2" noValidate>
          <div className="flex flex-col gap-2 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Tu correo electrónico
            </label>
            <input
              id="newsletter-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              placeholder={microcopy.placeholder}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") {
                  setStatus("idle");
                  setErrorMsg("");
                }
              }}
              disabled={status === "loading"}
              aria-invalid={status === "error"}
              aria-describedby="newsletter-help"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-600 disabled:opacity-60"
            />
            <motion.button
              type="submit"
              disabled={status === "loading"}
              whileHover={reduce ? undefined : { scale: 1.01 }}
              whileTap={reduce ? undefined : { scale: 0.99 }}
              transition={{ duration: 0.25, ease: easeOut }}
              className="shrink-0 rounded-lg border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-200 hover:cursor-pointer hover:border-zinc-500 hover:bg-zinc-900 disabled:cursor-default disabled:opacity-60"
            >
              {status === "loading" ? "Enviando…" : newsletter.button}
            </motion.button>
          </div>
          <p id="newsletter-help" className="text-xs text-zinc-500">
            {status === "error" ? (
              <span className="text-rose-300">{errorMsg}</span>
            ) : (
              microcopy.trustLine
            )}
          </p>
        </form>
      )}
    </div>
  );
}
*/

export function SignupCtaSection() {
  const scrollReveal = useScrollReveal();
  const reduce = useReducedMotion();
  const titleId = useId();

  return (
    <motion.section id="empezar" className={`${sectionClass} scroll-mt-16 pt-6`} {...scrollReveal}>
      <motion.div
        className="relative overflow-hidden rounded-2xl border border-cyan-400/30 bg-cyan-500/10 p-8 md:p-10"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.95, ease: easeOut }}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
          aria-hidden
        />
        <h2
          id={titleId}
          className="text-3xl font-semibold tracking-tight text-white md:text-4xl"
        >
          {signupClose.title}
        </h2>

        <div className="mt-5 max-w-2xl space-y-4 text-base leading-[1.7] text-zinc-200">
          {signupClose.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start gap-2">
          <MotionButton variant="primary" href={appUrl}>
            {signupCta.button}
          </MotionButton>
          <p className="text-sm text-zinc-300">{signupCta.micro}</p>
        </div>

        <p className="mt-8 max-w-2xl border-t border-cyan-400/20 pt-6 text-sm text-zinc-300">
          {signupClose.sayNo}
        </p>
      </motion.div>

      {/* Newsletter oculta por ahora: aun no la tenemos activa. Ver el bloque comentado arriba. */}
      {/* <NewsletterFallback /> */}
    </motion.section>
  );
}
