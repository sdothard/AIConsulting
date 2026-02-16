"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, Zap, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section className="grid-bg relative flex min-h-screen items-center overflow-hidden pt-20">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[128px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-0 h-[400px] w-[400px] rounded-full bg-accent-cyan/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent"
          >
            <Zap className="h-3.5 w-3.5" />
            AI-Powered Business Transformation
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6 text-5xl leading-tight font-bold tracking-tight md:text-7xl md:leading-tight"
          >
            Turn AI From{" "}
            <span className="gradient-text">Buzzword</span>
            <br />
            Into{" "}
            <span className="gradient-text">Bottom Line</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mb-10 max-w-2xl text-lg text-muted md:text-xl"
          >
            We help businesses cut through the AI hype. Our consultants design,
            build, and deploy AI solutions that deliver measurable ROI — not
            science projects.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#contact"
              className="group flex items-center gap-2 rounded-lg bg-accent px-8 py-3.5 text-sm font-medium text-white transition-all hover:bg-accent/80 hover:shadow-lg hover:shadow-accent/25"
            >
              Get a Free Assessment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#process"
              className="rounded-lg border border-card-border px-8 py-3.5 text-sm font-medium text-muted transition-all hover:border-foreground/20 hover:text-foreground"
            >
              See How It Works
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-3"
          >
            {[
              { icon: Bot, value: "50+", label: "AI Solutions Deployed" },
              { icon: TrendingUp, value: "3.2x", label: "Average ROI" },
              { icon: Zap, value: "40%", label: "Cost Reduction" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-2">
                <stat.icon className="mb-2 h-5 w-5 text-accent-cyan" />
                <span className="text-3xl font-bold">{stat.value}</span>
                <span className="text-sm text-muted">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
