"use client";

import Image from "next/image";
import { AtSign, Link2, Mail } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Why TribeHunt", href: "#why" },
  { label: "Apply", href: "#contact" },
];

const socialLinks = [
  {
    label: "Instagram",
    icon: AtSign,
    href: "https://www.instagram.com/tribehunt.creators/",
    handle: "@tribehunt.creators",
  },
  {
    label: "LinkedIn",
    icon: Link2,
    href: "https://linkedin.com/in/tribe-hunt-101780407",
    handle: "TribeHunt",
  },
  {
    label: "Email",
    icon: Mail,
    href: "mailto:tribehunt421@gmail.com",
    handle: "tribehunt421@gmail.com",
  },
];

export default function Footer() {
  return (
    <footer style={{ background: "#0D0D12", color: "white" }}>
      <div className="container">
        {/* Top section */}
        <div
          style={{
            paddingTop: "80px",
            paddingBottom: "60px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "4rem",
          }}
          className="flex flex-col md:grid"
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <Image
                src="/tribehunt-logo.png"
                alt="TribeHunt"
                width={40}
                height={40}
                style={{ borderRadius: 10, objectFit: "cover" }}
              />
              <span
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: "1.3rem",
                  letterSpacing: "-0.01em",
                }}
              >
                TribeHunt
              </span>
            </div>
            <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.7, maxWidth: 280 }}>
              Helping college creators land their first paid brand deals and build
              sustainable creator careers.
            </p>
          </div>

          {/* Navigate */}
          <div>
            <p
              style={{
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.35)",
                marginBottom: 20,
              }}
            >
              Navigate
            </p>
            <div className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  style={{
                    color: "rgba(255,255,255,0.6)",
                    textDecoration: "none",
                    fontSize: "0.9rem",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <p
              style={{
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.35)",
                marginBottom: 20,
              }}
            >
              Connect
            </p>
            <div className="flex flex-col gap-4">
              {socialLinks.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3"
                    style={{
                      color: "rgba(255,255,255,0.6)",
                      textDecoration: "none",
                      fontSize: "0.875rem",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#C6A96B")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                  >
                    <Icon size={15} />
                    {s.handle}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "rgba(255,255,255,0.08)" }} />

        {/* Bottom bar */}
        <div
          style={{
            paddingTop: 24,
            paddingBottom: 32,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.3)" }}>
            © 2026 TribeHunt. All rights reserved.
          </p>
          <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.3)" }}>
            Built for creators. Powered by ambition.
          </p>
        </div>
      </div>
    </footer>
  );
}
