"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Target, DollarSign, ChartLine } from "lucide-react";

const reasons = [
  {
    icon: GraduationCap,
    title: "College Niche Focus",
    desc: "We exclusively work with college creators — we understand your schedule, campus culture, and the content that resonates with Gen Z audiences.",
    color: "#C6A96B",
    bg: "rgba(198,169,107,0.1)",
  },
  {
    icon: Target,
    title: "Personalized Growth",
    desc: "No cookie-cutter playbooks. Every creator gets a strategy built around their unique voice, niche, and goals. One size fits none.",
    color: "#8B78C8",
    bg: "rgba(139,120,200,0.1)",
  },
  {
    icon: DollarSign,
    title: "No Upfront Fees",
    desc: "We earn when you earn. No retainers, no monthly fees, no upfront costs. We're fully invested in your success because our success depends on yours.",
    color: "#6497DC",
    bg: "rgba(100,151,220,0.1)",
  },
  {
    icon: ChartLine,
    title: "Results-Driven",
    desc: "Every strategy, outreach, and decision is driven by data and outcomes. We track what works and double down — not guess and hope.",
    color: "#C47A9B",
    bg: "rgba(196,122,155,0.1)",
  },
];

export default function WhyTribeHunt() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="why"
      className="section"
      ref={ref}
      style={{ background: "#EBEBF5" }}
    >
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <p className="label-caps mb-4">WHY TRIBEHUNT</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="display-lg" style={{ maxWidth: 600 }}>
              Built for creators,{" "}
              <em
                style={{
                  fontStyle: "italic",
                  background: "linear-gradient(135deg, #C6A96B 0%, #A8893A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                not brands
              </em>
            </h2>
            <p className="body-lg" style={{ maxWidth: 400 }}>
              Most agencies chase the biggest creators. We find the most promising
              ones — in college — and help them build a real, sustainable creator
              business from the ground up.
            </p>
          </div>
        </motion.div>

        {/* 2×2 grid of reason cards */}
        <div className="grid sm:grid-cols-2 gap-5">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card"
                style={{ padding: "2rem" }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: r.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                  }}
                >
                  <Icon size={22} color={r.color} strokeWidth={1.75} />
                </div>
                <h3 className="heading-sm mb-3">{r.title}</h3>
                <p className="body-md" style={{ fontSize: "0.92rem" }}>
                  {r.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Quote-like bottom pull */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 card"
          style={{
            padding: "2.5rem 3rem",
            background: "linear-gradient(135deg, rgba(198,169,107,0.08) 0%, rgba(139,120,200,0.06) 100%)",
            border: "1px solid rgba(198,169,107,0.2)",
          }}
        >
          <p
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: "clamp(1.2rem, 2vw, 1.6rem)",
              lineHeight: 1.5,
              color: "#0D0D12",
              letterSpacing: "-0.01em",
            }}
          >
            "TribeHunt was founded by college creators who know what it feels like to
            create great content with no brand deals coming in.{" "}
            <em style={{ color: "#C6A96B" }}>
              We built the system we wish we had.
            </em>"
          </p>
        </motion.div>
      </div>
    </section>
  );
}
