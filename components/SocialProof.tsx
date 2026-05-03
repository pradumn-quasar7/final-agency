"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, TrendingUp, Zap } from "lucide-react";

const stats = [
  {
    num: "50+",
    label: "College Creators",
    sub: "Growing and earning",
    icon: Users,
    color: "#C6A96B",
    bg: "rgba(198,169,107,0.1)",
  },
  {
    num: "100+",
    label: "Brand Deals",
    sub: "Facilitated and counting",
    icon: TrendingUp,
    color: "#8B78C8",
    bg: "rgba(139,120,200,0.1)",
  },
  {
    num: "3+",
    label: "Creator Niches",
    sub: "Lifestyle, Tech, Fashion",
    icon: Zap,
    color: "#6497DC",
    bg: "rgba(100,151,220,0.1)",
  },
];

const highlights = [
  "No upfront fees",
  "College-niche focus",
  "Results-driven",
  "Personalized growth",
];

export default function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="section-sm"
      style={{ background: "white" }}
    >
      <div className="container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="label-caps mb-3">SOCIAL PROOF</p>
          <h2
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              color: "#0D0D12",
            }}
          >
            Trusted by growing college creators
          </h2>
          <p className="body-md mt-3">
            From zero to their first brand deal — we've been there every step.
          </p>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-5 mb-10">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-stat"
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: s.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                  }}
                >
                  <Icon size={20} color={s.color} strokeWidth={1.75} />
                </div>
                <div className="number-xl text-gradient-gold mb-1">{s.num}</div>
                <div style={{ fontWeight: 600, color: "#0D0D12", fontSize: "1rem" }}>
                  {s.label}
                </div>
                <div style={{ fontSize: "0.82rem", color: "#9999B3", marginTop: 4 }}>
                  {s.sub}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Highlights pill row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {highlights.map((h) => (
            <span key={h} className="tag">
              {h}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
