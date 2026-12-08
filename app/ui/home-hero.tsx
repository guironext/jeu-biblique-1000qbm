"use client";

import { motion } from "framer-motion";
import {
  MotionLink,
  easeOutSoft,
  fadeUp,
  hoverLift,
  stagger,
  tap,
} from "@/app/ui/page-motion";

export function HomeHero({
  href,
  signedIn,
  headingClassName,
}: {
  href: string;
  signedIn: boolean;
  headingClassName: string;
}) {
  return (
    <div className="relative flex flex-1 flex-col">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(244,247,238,0.95),_transparent_58%),radial-gradient(ellipse_at_bottom_right,_rgba(212,221,184,0.45),_transparent_46%)]"
      />

      <div className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
        <motion.main
          className="text-center"
          initial="hidden"
          animate="show"
          variants={stagger}
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-semibold tracking-[0.22em] text-olive-800 uppercase sm:text-sm"
          >
            Jeu biblique
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className={`${headingClassName} mt-3 text-[2.35rem] leading-none font-semibold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl`}
          >
            1000 QBM
          </motion.h1>
          <motion.span
            className="mx-auto mt-5 block h-px origin-center bg-olive-800"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.28, ease: easeOutSoft }}
            style={{ width: 64 }}
          />
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-xl text-[0.95rem] leading-7 text-stone-600 sm:text-lg sm:leading-8"
          >
            Un parcours de questions à choix unique, stage après stage.
            Inscrivez-vous avec votre email, puis commencez par le premier stage.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row"
          >
            <MotionLink
              href={href}
              whileHover={hoverLift}
              whileTap={tap}
              className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-olive-800 px-6 text-sm font-semibold text-white hover:bg-olive-900 sm:w-auto sm:min-w-40"
            >
              {signedIn ? "Continuer" : "S'inscrire"}
            </MotionLink>
            {signedIn ? null : (
              <MotionLink
                href="/login"
                whileHover={hoverLift}
                whileTap={tap}
                className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-stone-300 bg-white/80 px-6 text-sm font-semibold text-stone-800 hover:bg-white sm:w-auto sm:min-w-40"
              >
                Se connecter
              </MotionLink>
            )}
          </motion.div>
        </motion.main>
      </div>
    </div>
  );
}
