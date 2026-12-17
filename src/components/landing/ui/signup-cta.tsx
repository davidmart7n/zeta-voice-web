"use client";

import { appUrl, signupCta } from "../landing-data";
import { MotionButton } from "./motion-button";

/**
 * El mismo CTA, con las mismas palabras, en los cuatro puntos de la página.
 * Si cambia el texto del botón, cambia en los cuatro a la vez.
 */
export function SignupCta({ className }: { className?: string }) {
  return (
    <div className={`flex flex-col items-start gap-2 ${className ?? ""}`}>
      <MotionButton variant="primary" href={appUrl}>
        {signupCta.button}
      </MotionButton>
      <p className="text-sm text-zinc-400">{signupCta.micro}</p>
    </div>
  );
}
