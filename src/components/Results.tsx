"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const caseStudies = [
  {
    industry: "Healthcare",
    metric: "60% faster",
    result: "patient intake processing",
    description:
      "Deployed an AI document processing pipeline that extracts, validates, and routes patient forms — eliminating 12 hours of manual data entry per day.",
    tags: ["Document AI", "Workflow Automation"],
  },
  {
    industry: "Logistics",
    metric: "$2.1M saved",
    result: "in annual operating costs",
    description:
      "Built a predictive routing and demand forecasting system that optimized fleet utilization and reduced deadhead miles by 35%.",
    tags: ["Predictive Analytics", "Optimization"],
  },
  {
    industry: "Financial Services",
    metric: "94% accuracy",
    result: "fraud detection rate",
    description:
      "Implemented a real-time transaction monitoring system using anomaly detection ML models, catching fraud before settlement.",
    tags: ["Machine Learning", "Real-Time"],
  },
];

const testimonials = [
  {
    quote:
      "They didn't just hand us a model — they integrated it into our actual workflow. Our team adopted it in a week.",
    name: "Sarah Chen",
    title: "VP Operations",
    company: "MedFlow Health",
  },
  {
    quote:
      "Other consultants gave us a 90-page report. These guys gave us a working prototype in two weeks.",
    name: "Marcus Johnson",
    title: "CTO",
    company: "Apex Logistics",
  },
];

export default function Results() {
  return (
    <section id="results" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-medium tracking-widest text-accent uppercase">
            Results
          </span>
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Outcomes, Not{" "}
            <span className="gradient-text">Outputs</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted">
            Placeholder case studies — replace with your real client wins.
          </p>
        </motion.div>

        {/* Case Study Cards */}
        <div className="mb-20 grid gap-6 lg:grid-cols-3">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={cs.industry}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="gradient-border rounded-2xl bg-card p-8"
            >
              <span className="mb-4 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                {cs.industry}
              </span>
              <div className="mb-2">
                <span className="text-3xl font-bold gradient-text">
                  {cs.metric}
                </span>
                <span className="ml-2 text-muted">{cs.result}</span>
              </div>
              <p className="mb-6 leading-relaxed text-muted">
                {cs.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {cs.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-card-border px-2.5 py-1 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-card-border bg-card/50 p-8"
            >
              <Quote className="mb-4 h-6 w-6 text-accent/40" />
              <p className="mb-6 text-lg leading-relaxed italic text-foreground/90">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-muted">
                  {t.title}, {t.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
