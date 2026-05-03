"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, Handshake, FileText } from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Creator Growth",
    desc: "Personalized growth strategies built around your niche, content style, and goals — helping you build an audience brands want to work with.",
    tags: ["Audience Building", "Niche Strategy", "Profile Optimization"],
    color: "linear-gradient(145deg, #C6A96B 0%, #E8C87A 40%, #F5E0A0 100%)",
  },
  {
    icon: Handshake,
    title: "Brand Deals",
    desc: "We connect you directly with relevant brands and handle all negotiation. You focus on creating — we handle the business, contracts, and payments.",
    tags: ["Brand Outreach", "Deal Negotiation", "Contract Support"],
    badge: "POPULAR",
    color: "linear-gradient(145deg, #8B78C8 0%, #A89FE0 40%, #C5BDEE 100%)",
  },
  {
    icon: FileText,
    title: "Content Strategy",
    desc: "Data-driven content frameworks that maximize your reach and engagement. We help you create content that converts followers into revenue.",
    tags: ["Content Calendar", "Hooks & Scripts", "Analytics"],
    color: "linear-gradient(145deg, #6497DC 0%, #88B5E8 40%, #B4D0F5 100%)",
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="services"
      ref={ref}
      style={{
        background: "#EBEBF5",
        padding: "100px 0",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 32px",
        }}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#5A5A72",
              marginBottom: 16,
            }}
          >
            WHAT WE DO
          </p>
          <h2
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              color: "#0D0D12",
            }}
          >
            Everything you need to{" "}
            <em
              style={{
                fontStyle: "italic",
                background: "linear-gradient(135deg, #C6A96B 0%, #A8893A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              start earning
            </em>
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.1rem",
              lineHeight: 1.7,
              color: "#5A5A72",
              maxWidth: 500,
              margin: "16px auto 0",
            }}
          >
            Three pillars that transform college creators into paid professionals.
          </p>
        </motion.div>

        {/* Cards — explicit CSS grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
          }}
        >
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  background: "white",
                  borderRadius: 28,
                  border: "1px solid rgba(0,0,0,0.07)",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  transition: "box-shadow 0.3s ease, transform 0.3s ease",
                }}
                whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(0,0,0,0.1)" }}
              >
                {/* Gradient top visual */}
                <div
                  style={{
                    background: s.color,
                    height: 180,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                  }}
                >
                  {s.badge && (
                    <div
                      style={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        background: "rgba(0,0,0,0.18)",
                        color: "white",
                        borderRadius: 100,
                        padding: "4px 12px",
                        fontSize: "0.65rem",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      {s.badge}
                    </div>
                  )}
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 20,
                      background: "rgba(255,255,255,0.3)",
                      backdropFilter: "blur(8px)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={30} color="white" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: "28px 28px 28px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <h3
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                      color: "#0D0D12",
                      marginBottom: 12,
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.9rem",
                      lineHeight: 1.65,
                      color: "#5A5A72",
                      flex: 1,
                    }}
                  >
                    {s.desc}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "0.72rem",
                          fontWeight: 500,
                          color: "#5A5A72",
                          background: "#F7F7FC",
                          border: "1px solid rgba(0,0,0,0.1)",
                          borderRadius: 100,
                          padding: "5px 12px",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile: 1 column override */}
        <style>{`
          @media (max-width: 768px) {
            #services-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
