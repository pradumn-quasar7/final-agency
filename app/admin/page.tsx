"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { Download, Users, AtSign, MessageSquare, Calendar, Lock } from "lucide-react";

type Lead = {
  id: number;
  name: string;
  email: string;
  instagram_handle: string | null;
  message: string | null;
  created_at: string;
};

type Stats = {
  total: number;
  with_instagram: number;
  with_message: number;
  this_week: number;
};

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/leads?password=${encodeURIComponent(password)}`);
      if (res.ok) {
        const data = await res.json();
        setLeads(data.leads || []);
        setStats(data.stats || null);
        setAuthed(true);
      } else {
        setError("Incorrect password. Try again.");
      }
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  };

  const exportCSV = async () => {
    const res = await fetch(`/api/leads?password=${encodeURIComponent(password)}&format=csv`);
    if (res.ok) {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "tribehunt-leads.csv";
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  if (!authed) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#EBEBF5",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: 28,
            padding: "3rem",
            width: "100%",
            maxWidth: 420,
            border: "1px solid rgba(0,0,0,0.07)",
            boxShadow: "0 16px 48px rgba(0,0,0,0.08)",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
            <Image
              src="/tribehunt-logo.png"
              alt="TribeHunt"
              width={44}
              height={44}
              style={{ borderRadius: 12, objectFit: "cover" }}
            />
            <div>
              <div
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: "1.3rem",
                  color: "#0D0D12",
                }}
              >
                TribeHunt
              </div>
              <div style={{ fontSize: "0.72rem", color: "#9999B3", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600 }}>
                Admin Dashboard
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 28 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: "rgba(198,169,107,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Lock size={24} color="#C6A96B" />
            </div>
          </div>

          <h1
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: "1.75rem",
              color: "#0D0D12",
              textAlign: "center",
              marginBottom: 8,
            }}
          >
            Access Dashboard
          </h1>
          <p style={{ textAlign: "center", color: "#9999B3", fontSize: "0.875rem", marginBottom: 28 }}>
            Enter your admin password to view leads
          </p>

          <form onSubmit={login}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-field"
              placeholder="Admin password"
              style={{ marginBottom: 12 }}
              required
            />
            {error && (
              <div
                style={{
                  padding: "10px 14px",
                  background: "rgba(220,50,50,0.06)",
                  border: "1px solid rgba(220,50,50,0.15)",
                  borderRadius: 12,
                  color: "#C03030",
                  fontSize: "0.85rem",
                  marginBottom: 12,
                }}
              >
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width: "100%", justifyContent: "center", borderRadius: 14 }}
            >
              {loading ? "Checking…" : "Access Dashboard →"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const statCards = [
    { label: "Total Leads", value: stats?.total ?? 0, icon: Users, color: "#C6A96B", bg: "rgba(198,169,107,0.1)" },
    { label: "With Instagram", value: stats?.with_instagram ?? 0, icon: AtSign, color: "#8B78C8", bg: "rgba(139,120,200,0.1)" },
    { label: "With Message", value: stats?.with_message ?? 0, icon: MessageSquare, color: "#6497DC", bg: "rgba(100,151,220,0.1)" },
    { label: "This Week", value: stats?.this_week ?? 0, icon: Calendar, color: "#C47A9B", bg: "rgba(196,122,155,0.1)" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#EBEBF5", padding: "32px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
          <div>
            <h1
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "2rem",
                color: "#0D0D12",
                fontWeight: 400,
              }}
            >
              TribeHunt Admin
            </h1>
            <p style={{ color: "#9999B3", fontSize: "0.875rem", marginTop: 4 }}>Leads Dashboard</p>
          </div>
          <button onClick={exportCSV} className="btn-primary" style={{ gap: 8 }}>
            <Download size={16} />
            Export CSV
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }} className="grid-cols-2 md:grid-cols-4">
          {statCards.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                style={{
                  background: "white",
                  borderRadius: 20,
                  padding: "20px 24px",
                  border: "1px solid rgba(0,0,0,0.07)",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={16} color={s.color} />
                  </div>
                  <span style={{ fontSize: "0.78rem", color: "#9999B3", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                    {s.label}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontSize: "2.5rem",
                    fontWeight: 400,
                    color: "#0D0D12",
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </div>
              </div>
            );
          })}
        </div>

        {/* Table */}
        <div style={{ background: "white", borderRadius: 24, border: "1px solid rgba(0,0,0,0.07)", overflow: "hidden", boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div style={{ padding: "20px 28px", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
            <h2 style={{ fontWeight: 600, fontSize: "1rem", color: "#0D0D12" }}>
              All Leads <span style={{ color: "#9999B3", fontWeight: 400 }}>({leads.length})</span>
            </h2>
          </div>

          {leads.length === 0 ? (
            <div style={{ padding: "48px", textAlign: "center", color: "#9999B3" }}>
              <Users size={40} style={{ margin: "0 auto 12px", opacity: 0.3 }} />
              <p>No leads yet. Share your website to start collecting!</p>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#F7F7FC" }}>
                    {["ID", "NAME", "EMAIL", "INSTAGRAM", "MESSAGE", "DATE"].map((h) => (
                      <th
                        key={h}
                        style={{
                          padding: "12px 20px",
                          textAlign: "left",
                          fontSize: "0.68rem",
                          fontWeight: 700,
                          letterSpacing: "0.1em",
                          color: "#9999B3",
                          textTransform: "uppercase",
                          borderBottom: "1px solid rgba(0,0,0,0.06)",
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead, i) => (
                    <tr
                      key={lead.id}
                      style={{
                        borderBottom: i < leads.length - 1 ? "1px solid rgba(0,0,0,0.05)" : "none",
                        transition: "background 0.15s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#F7F7FC")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      <td style={{ padding: "14px 20px", fontSize: "0.85rem", color: "#9999B3" }}>
                        #{lead.id}
                      </td>
                      <td style={{ padding: "14px 20px", fontSize: "0.9rem", fontWeight: 600, color: "#0D0D12" }}>
                        {lead.name}
                      </td>
                      <td style={{ padding: "14px 20px" }}>
                        <a href={`mailto:${lead.email}`} style={{ color: "#6497DC", fontSize: "0.875rem", textDecoration: "none" }}>
                          {lead.email}
                        </a>
                      </td>
                      <td style={{ padding: "14px 20px" }}>
                        {lead.instagram_handle ? (
                          <a
                            href={`https://instagram.com/${lead.instagram_handle.replace("@", "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: "#C6A96B", fontSize: "0.875rem", textDecoration: "none", fontWeight: 500 }}
                          >
                            {lead.instagram_handle.startsWith("@") ? lead.instagram_handle : `@${lead.instagram_handle}`}
                          </a>
                        ) : (
                          <span style={{ color: "#9999B3", fontSize: "0.8rem" }}>—</span>
                        )}
                      </td>
                      <td style={{ padding: "14px 20px", maxWidth: 260 }}>
                        <span style={{ fontSize: "0.85rem", color: "#5A5A72", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                          {lead.message || <span style={{ color: "#9999B3" }}>—</span>}
                        </span>
                      </td>
                      <td style={{ padding: "14px 20px", fontSize: "0.82rem", color: "#9999B3", whiteSpace: "nowrap" }}>
                        {new Date(lead.created_at).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
