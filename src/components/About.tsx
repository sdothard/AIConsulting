"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const differentiators = [
  "We build, not just advise — working code, not slide decks",
  "Senior engineers only — no junior handoffs",
  "Industry experience in healthcare, logistics, finance, and manufacturing",
  "Transparent pricing — fixed scope, no surprise invoices",
  "Knowledge transfer built into every engagement",
  "Post-launch support and model monitoring included",
];

export default function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="pointer-events-none absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="mb-4 inline-block text-sm font-medium tracking-widest text-accent uppercase">
              Why Us
            </span>
            <h2 className="mb-6 text-4xl font-bold md:text-5xl">
              We&apos;re Not Your Typical{" "}
              <span className="gradient-text">Consultants</span>
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-muted">
              Most AI consultancies sell you a strategy document and disappear.
              We stick around until the solution is live, adopted, and
              delivering results. Our team has shipped AI products at scale —
              and we bring that operator mindset to every engagement.
            </p>

            <ul className="space-y-4">
              {differentiators.map((item) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent-green" />
                  <span className="text-muted">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right: Visual placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="gradient-border flex aspect-square items-center justify-center rounded-3xl bg-card"
          >
            <div className="text-center px-8">
              <p className="text-6xl font-bold gradient-text mb-4">15+</p>
              <p className="text-xl font-semibold mb-2">Years in Tech</p>
              <p className="text-muted">
                Replace this with a team photo, video, or animated visual
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
