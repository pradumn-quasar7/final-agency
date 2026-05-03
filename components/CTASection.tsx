"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, AlertCircle, AtSign, Loader2 } from "lucide-react";

type FormState = "idle" | "loading" | "success" | "error";

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({ name: "", email: "", instagram: "", message: "" });
  const [errMsg, setErrMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    setErrMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          instagram_handle: form.instagram,
          message: form.message,
          source: "website",
        }),
      });
      if (res.ok) {
        setState("success");
      } else {
        const data = await res.json();
        setErrMsg(data.error || "Something went wrong.");
        setState("error");
      }
    } catch {
      setErrMsg("Network error. Please try again.");
      setState("error");
    }
  };

  return (
    <section
      id="contact"
      className="section"
      ref={ref}
      style={{ background: "white" }}
    >
      <div className="container-narrow">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="label-caps mb-4">GET STARTED</p>
          <h2 className="display-lg">
            Ready to Start{" "}
            <em
              style={{
                fontStyle: "italic",
                background: "linear-gradient(135deg, #C6A96B 0%, #A8893A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Earning?
            </em>
          </h2>
          <p className="body-lg mt-4">
            Fill out the form below and our team will reach out within 24 hours.
            No commitment required.
          </p>
        </motion.div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card"
          style={{ padding: "3rem", borderRadius: 32 }}
        >
          <AnimatePresence mode="wait">
            {state === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center text-center py-8"
              >
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #C6A96B, #A8893A)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 24,
                  }}
                >
                  <CheckCircle size={32} color="white" />
                </div>
                <h3
                  className="display-md"
                  style={{ marginBottom: 12, fontSize: "2rem" }}
                >
                  Application Received! 🎉
                </h3>
                <p className="body-lg">
                  Our team will review your application and reach out within 24 hours.
                  Check your inbox!
                </p>
                <button
                  onClick={() => { setState("idle"); setForm({ name: "", email: "", instagram: "", message: "" }); }}
                  className="btn-secondary mt-8"
                >
                  Submit another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  {/* Name */}
                  <div>
                    <label className="label-caps mb-2 block" style={{ marginBottom: 8 }}>
                      Full Name *
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="form-field"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  {/* Email */}
                  <div>
                    <label className="label-caps mb-2 block" style={{ marginBottom: 8 }}>
                      Email *
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      className="form-field"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                {/* Instagram */}
                <div className="mb-5">
                  <label className="label-caps block" style={{ marginBottom: 8 }}>
                    Instagram Handle
                  </label>
                  <div style={{ position: "relative" }}>
                    <AtSign
                      size={16}
                      style={{
                        position: "absolute",
                        left: 16,
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "#9999B3",
                      }}
                    />
                    <input
                      name="instagram"
                      value={form.instagram}
                      onChange={handleChange}
                      className="form-field"
                      style={{ paddingLeft: 40 }}
                      placeholder="@yourcreatorhandle"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="mb-7">
                  <label className="label-caps block" style={{ marginBottom: 8 }}>
                    Tell Us About Yourself
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    className="form-field"
                    style={{ resize: "vertical" }}
                    placeholder="Your niche, follower count, what you're looking to achieve..."
                  />
                </div>

                {/* Error */}
                {state === "error" && (
                  <div
                    className="flex items-center gap-2 mb-5 p-4 rounded-2xl"
                    style={{
                      background: "rgba(220,50,50,0.06)",
                      border: "1px solid rgba(220,50,50,0.15)",
                      color: "#C03030",
                      fontSize: "0.875rem",
                    }}
                  >
                    <AlertCircle size={16} />
                    {errMsg}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="btn-gold w-full"
                  style={{ justifyContent: "center", opacity: state === "loading" ? 0.7 : 1 }}
                >
                  {state === "loading" ? (
                    <><Loader2 size={18} style={{ animation: "spin 1s linear infinite" }} /> Sending…</>
                  ) : (
                    <><Send size={16} /> Send Application</>
                  )}
                </button>

                <p
                  className="text-center mt-5"
                  style={{ fontSize: "0.8rem", color: "#9999B3" }}
                >
                  No spam. No commitments. We'll only reach out if we can genuinely
                  help you.
                </p>

                <p
                  className="text-center mt-2"
                  style={{ fontSize: "0.875rem", color: "#5A5A72" }}
                >
                  Prefer to DM us?{" "}
                  <a
                    href="https://instagram.com/tribehunt.creators"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#C6A96B", fontWeight: 500 }}
                  >
                    @tribehunt.creators
                  </a>{" "}
                  on Instagram
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
