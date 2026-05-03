"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Hero() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      ref={ref}
      style={{
        background: "linear-gradient(180deg, #D8D8F0 0%, #E4E4F2 40%, #EBEBF5 100%)",
        paddingTop: 80,
        paddingBottom: 0,
        minHeight: "calc(100vh - 72px)",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Gradient blobs */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          top: -100,
          right: -100,
          background: "radial-gradient(ellipse at center, rgba(198,169,107,0.5) 0%, rgba(198,169,107,0.15) 50%, transparent 75%)",
          filter: "blur(60px)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          bottom: 100,
          left: -80,
          background: "radial-gradient(ellipse at center, rgba(139,120,200,0.4) 0%, rgba(139,120,200,0.1) 50%, transparent 75%)",
          filter: "blur(80px)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          top: 200,
          left: "40%",
          background: "radial-gradient(ellipse at center, rgba(100,140,220,0.3) 0%, rgba(100,140,220,0.08) 50%, transparent 75%)",
          filter: "blur(80px)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      {/* Hero content */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 32px",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Label pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "7px 16px",
            background: "white",
            border: "1px solid rgba(0,0,0,0.1)",
            borderRadius: 100,
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.8rem",
            fontWeight: 500,
            color: "#5A5A72",
            marginBottom: 32,
            marginTop: 16,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #C6A96B, #A8893A)",
              display: "inline-block",
              flexShrink: 0,
            }}
          />
          Creator-First Agency
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: "clamp(3rem, 7vw, 6.5rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.025em",
            color: "#0D0D12",
            fontWeight: 400,
            textAlign: "center",
            maxWidth: 900,
          }}
        >
          Helping College{" "}
          <em
            style={{
              fontStyle: "italic",
              background: "linear-gradient(135deg, #C6A96B 0%, #A8893A 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Creators
          </em>{" "}
          Get Paid
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "1.15rem",
            lineHeight: 1.7,
            color: "#5A5A72",
            textAlign: "center",
            maxWidth: 580,
            marginTop: 24,
          }}
        >
          We turn small creators into earning creators through brand deals and
          growth strategy.{" "}
          <strong style={{ color: "#0D0D12", fontWeight: 600 }}>
            No upfront fees. Just results.
          </strong>
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            marginTop: 40,
          }}
        >
          <a
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "14px 32px",
              background: "linear-gradient(135deg, #C6A96B 0%, #A8893A 100%)",
              color: "white",
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              fontWeight: 600,
              borderRadius: 100,
              textDecoration: "none",
              boxShadow: "0 4px 20px rgba(198,169,107,0.35)",
              transition: "all 0.25s ease",
              letterSpacing: "-0.01em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 36px rgba(198,169,107,0.45)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(198,169,107,0.35)";
            }}
          >
            Join as Creator →
          </a>
          <a
            href="#services"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "13px 28px",
              background: "transparent",
              color: "#0D0D12",
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              fontWeight: 500,
              borderRadius: 100,
              textDecoration: "none",
              border: "1.5px solid rgba(0,0,0,0.15)",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.8)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            See How It Works
          </a>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.45 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginTop: 32,
            marginBottom: 64,
          }}
        >
          <div style={{ display: "flex" }}>
            {["#C6A96B", "#A8893A", "#8B78C8", "#6497DC", "#C47A9B"].map((c, i) => (
              <div
                key={i}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  background: c,
                  border: "2px solid white",
                  marginLeft: i === 0 ? 0 : -8,
                  zIndex: 5 - i,
                  position: "relative",
                }}
              />
            ))}
          </div>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", color: "#5A5A72" }}>
            <strong style={{ color: "#0D0D12" }}>50+ creators</strong> already growing with TribeHunt
          </span>
        </motion.div>

        {/* Hero bottom card */}
        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.97 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: "100%", maxWidth: 1100 }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.88)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.9)",
              borderRadius: "32px 32px 0 0",
              padding: "48px 48px 56px",
              boxShadow: "0 -4px 40px rgba(0,0,0,0.06)",
            }}
          >
            {/* Stats row — 3 columns */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 24,
                marginBottom: 32,
              }}
            >
              {[
                { num: "50+", label: "College Creators", sub: "Growing & earning" },
                { num: "100+", label: "Brand Deals", sub: "Facilitated and counting" },
                { num: "3+", label: "Creator Niches", sub: "Lifestyle · Tech · Fashion" },
              ].map((s) => (
                <div
                  key={s.num}
                  style={{
                    textAlign: "center",
                    padding: "28px 24px",
                    background: "rgba(235,235,245,0.7)",
                    borderRadius: 20,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Instrument Serif', Georgia, serif",
                      fontSize: "clamp(2.5rem, 4vw, 4rem)",
                      fontWeight: 400,
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                      background: "linear-gradient(135deg, #C6A96B 0%, #A8893A 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      marginBottom: 8,
                    }}
                  >
                    {s.num}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      color: "#0D0D12",
                    }}
                  >
                    {s.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.8rem",
                      color: "#9999B3",
                      marginTop: 4,
                    }}
                  >
                    {s.sub}
                  </div>
                </div>
              ))}
            </div>

            {/* Tags row */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
              {["No Upfront Fees", "College-Niche Focus", "Results-Driven", "Personalized Growth", "Brand Outreach", "Content Strategy"].map((f) => (
                <span
                  key={f}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.8rem",
                    fontWeight: 500,
                    color: "#5A5A72",
                    background: "white",
                    border: "1px solid rgba(0,0,0,0.1)",
                    borderRadius: 100,
                    padding: "7px 16px",
                  }}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
