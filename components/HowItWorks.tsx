"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Apply",
    desc: "Fill out our quick application form. Tell us about your niche, current following, and content goals. No follower count minimums.",
    color: "linear-gradient(145deg, #C6A96B, #E8C87A)",
  },
  {
    num: "02",
    title: "Get Strategy",
    desc: "We build a personalized growth and monetization roadmap. You'll get clarity on what content to create, when to post, and how to attract brands.",
    color: "linear-gradient(145deg, #8B78C8, #A89FE0)",
  },
  {
    num: "03",
    title: "Land Deals",
    desc: "We pitch you to relevant brands and handle all negotiations. Your first brand deal is closer than you think.",
    color: "linear-gradient(145deg, #6497DC, #88B5E8)",
  },
  {
    num: "04",
    title: "Grow & Scale",
    desc: "Once you land your first deal, we help you build a sustainable creator business — consistent partnerships, higher rates, a loyal audience.",
    color: "linear-gradient(145deg, #C47A9B, #DFA8C0)",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="how-it-works"
      className="section"
      ref={ref}
      style={{ background: "white" }}
    >
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="label-caps mb-4">PROCESS</p>
          <h2 className="display-lg">
            From creator to{" "}
            <em
              style={{
                fontStyle: "italic",
                background: "linear-gradient(135deg, #C6A96B 0%, #A8893A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              paid professional
            </em>
          </h2>
          <p className="body-lg mt-4" style={{ maxWidth: 500, margin: "16px auto 0" }}>
            A clear, proven path that takes you from unknown to earning in 4 steps.
          </p>
        </motion.div>

        {/* Steps — alternating layout like Sarvam */}
        <div className="space-y-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <div
                className="card flex flex-col md:flex-row items-center gap-8 overflow-hidden"
                style={{
                  padding: 0,
                  borderRadius: 28,
                }}
              >
                {/* Number blob side */}
                <div
                  style={{
                    background: step.color,
                    minWidth: 220,
                    minHeight: 200,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                  className="w-full md:w-auto"
                >
                  <div
                    style={{
                      fontFamily: "'Instrument Serif', Georgia, serif",
                      fontSize: "5rem",
                      fontWeight: 400,
                      color: "rgba(255,255,255,0.35)",
                      lineHeight: 1,
                    }}
                  >
                    {step.num}
                  </div>
                </div>

                {/* Content side */}
                <div style={{ padding: "2.5rem 2.5rem 2.5rem 0.5rem" }} className="flex-1">
                  <h3
                    style={{
                      fontFamily: "'Instrument Serif', Georgia, serif",
                      fontSize: "1.75rem",
                      fontWeight: 400,
                      letterSpacing: "-0.015em",
                      color: "#0D0D12",
                      marginBottom: 12,
                    }}
                  >
                    {step.title}
                  </h3>
                  <p className="body-md" style={{ maxWidth: 520 }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="text-center mt-16"
        >
          <a href="#contact" className="btn-gold">
            Start Your Journey →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
