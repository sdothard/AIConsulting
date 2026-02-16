"use client";

import { motion } from "framer-motion";
import { Search, Pencil, Rocket, LineChart } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discovery",
    description:
      "We dive deep into your operations, tech stack, and pain points. We identify where AI will deliver the highest ROI — and where it won't.",
    color: "bg-accent",
  },
  {
    number: "02",
    icon: Pencil,
    title: "Design",
    description:
      "We architect a solution tailored to your business. No off-the-shelf templates. Every workflow, integration, and model is purpose-built.",
    color: "bg-accent-cyan",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Deploy",
    description:
      "We build, test, and launch in rapid sprints. You see working software every two weeks — not a slide deck in six months.",
    color: "bg-accent-green",
  },
  {
    number: "04",
    icon: LineChart,
    title: "Optimize",
    description:
      "Post-launch, we monitor performance, retrain models, and iterate. AI gets smarter over time — and so does your competitive advantage.",
    color: "bg-accent",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-32">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute top-1/2 left-0 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-accent-cyan/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-medium tracking-widest text-accent uppercase">
            Our Process
          </span>
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            From Idea to{" "}
            <span className="gradient-text">Production</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted">
            A battle-tested process that eliminates waste and delivers results.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative"
            >
              {/* Connector line (hidden on last item and mobile) */}
              {i < steps.length - 1 && (
                <div className="absolute top-8 right-0 hidden h-px w-8 translate-x-full bg-gradient-to-r from-card-border to-transparent lg:block" />
              )}

              <div className="flex flex-col items-start">
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${step.color}/10`}
                >
                  <step.icon className={`h-7 w-7 ${step.color.replace("bg-", "text-")}`} />
                </div>
                <span className="mb-2 text-sm font-mono text-muted">
                  {step.number}
                </span>
                <h3 className="mb-3 text-xl font-semibold">{step.title}</h3>
                <p className="leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
