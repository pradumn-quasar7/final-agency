"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const links = [
  { label: "SERVICES", href: "#services" },
  { label: "HOW IT WORKS", href: "#how-it-works" },
  { label: "WHY US", href: "#why" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Outer positioning wrapper — sticky at top with horizontal padding */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "12px 24px",
          pointerEvents: "none",
        }}
      >
        {/* The actual pill navbar */}
        <nav
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            pointerEvents: "auto",
            background: "rgba(255, 255, 255, 0.92)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(0,0,0,0.08)",
            borderRadius: 100,
            boxShadow: scrolled
              ? "0 8px 40px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)"
              : "0 4px 20px rgba(0,0,0,0.07), 0 1px 4px rgba(0,0,0,0.04)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 8px 8px 20px",
            transition: "box-shadow 0.3s ease",
          }}
        >
          {/* Logo */}
          <a href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", flexShrink: 0 }}>
            <Image
              src="/tribehunt-logo.png"
              alt="TribeHunt"
              width={36}
              height={36}
              style={{ borderRadius: 8, objectFit: "cover" }}
            />
            <span
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "1.15rem",
                letterSpacing: "-0.01em",
                color: "#0D0D12",
                fontWeight: 400,
              }}
            >
              TribeHunt
            </span>
          </a>

          {/* Desktop nav links */}
          <div
            className="hidden md:flex"
            style={{ alignItems: "center", gap: 28 }}
          >
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() => handleNav(l.href)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#5A5A72",
                  padding: 0,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#0D0D12")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#5A5A72")}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="hidden md:flex" style={{ alignItems: "center", gap: 8 }}>
            <button
              onClick={() => handleNav("#contact")}
              style={{
                background: "transparent",
                border: "1.5px solid rgba(0,0,0,0.15)",
                borderRadius: 100,
                padding: "9px 20px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.85rem",
                fontWeight: 500,
                color: "#0D0D12",
                cursor: "pointer",
                transition: "all 0.2s",
                letterSpacing: "-0.01em",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(0,0,0,0.04)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              Contact Us
            </button>
            <button
              onClick={() => handleNav("#contact")}
              style={{
                background: "#0D0D12",
                border: "none",
                borderRadius: 100,
                padding: "10px 22px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.85rem",
                fontWeight: 500,
                color: "white",
                cursor: "pointer",
                transition: "all 0.2s",
                letterSpacing: "-0.01em",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#2A2A3A";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#0D0D12";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Join as Creator →
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0D0D12",
              marginRight: 4,
            }}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile dropdown */}
        {open && (
          <div
            style={{
              maxWidth: 1100,
              margin: "8px auto 0",
              pointerEvents: "auto",
              background: "white",
              borderRadius: 20,
              border: "1px solid rgba(0,0,0,0.08)",
              boxShadow: "0 16px 48px rgba(0,0,0,0.12)",
              padding: "12px",
              overflow: "hidden",
            }}
          >
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() => handleNav(l.href)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  background: "none",
                  border: "none",
                  borderRadius: 12,
                  padding: "12px 16px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#5A5A72",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(0,0,0,0.04)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
              >
                {l.label}
              </button>
            ))}
            <div style={{ height: 1, background: "rgba(0,0,0,0.07)", margin: "8px 0" }} />
            <button
              onClick={() => handleNav("#contact")}
              style={{
                display: "block",
                width: "100%",
                background: "#0D0D12",
                border: "none",
                borderRadius: 14,
                padding: "14px 20px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.9rem",
                fontWeight: 500,
                color: "white",
                cursor: "pointer",
                marginTop: 4,
              }}
            >
              Join as Creator →
            </button>
          </div>
        )}
      </div>

      {/* Spacer so content doesn't hide under fixed nav */}
      <div style={{ height: 72 }} />
    </>
  );
}
