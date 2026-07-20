/* eslint-disable */
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Loader2, CheckCircle2 } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  country: string;
  cityState: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  country?: string;
  cityState?: string;
}

const STORAGE_KEY = "aevitas_quote_popup_shown";

export default function QuotePopup() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const firstInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<FormData>({
    name: "", email: "", phone: "", country: "",
    cityState: "", subject: "", message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  // Mount guard — ensures createPortal only runs client-side
  useEffect(() => { setMounted(true); }, []);

  // Show popup after 10s on every page load/refresh (easy for testing)
  useEffect(() => {
    if (!mounted) return;
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 10000);
    return () => clearTimeout(timer);
  }, [mounted]);

  // Lock body scroll
  useEffect(() => {
    if (!mounted) return;
    if (isOpen) {
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = originalStyle; };
    }
  }, [isOpen, mounted]);

  // ESC key
  useEffect(() => {
    if (!mounted) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") closeModal(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [mounted]);

  // Auto-focus first input
  useEffect(() => {
    if (isOpen) setTimeout(() => firstInputRef.current?.focus(), 350);
  }, [isOpen]);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => { setIsSubmitted(false); setErrors({}); }, 400);
  }, []);

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.phone.trim()) e.phone = "Phone is required";
    else if (!/^\+?[\d\s\-(). ]{7,20}$/.test(form.phone)) e.phone = "Enter a valid phone number";
    if (!form.country.trim()) e.country = "Country is required";
    if (!form.cityState.trim()) e.cityState = "City / State is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field: keyof FormData) =>
    (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm(p => ({ ...p, [field]: ev.target.value }));
      if (errors[field as keyof FormErrors])
        setErrors(p => ({ ...p, [field]: undefined }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 1800));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const inputBase: React.CSSProperties = {
    width: "100%", height: "52px", padding: "0 16px",
    background: "rgba(255,255,255,0.6)",
    border: "1px solid rgba(61,43,31,0.18)",
    borderRadius: "10px", fontSize: "13px", color: "#3D2B1F",
    outline: "none", fontFamily: "inherit",
    transition: "border-color 0.2s, box-shadow 0.2s",
  };

  const onFocusStyle = (e: React.FocusEvent<any>, hasError: boolean) => {
    if (!hasError) {
      e.currentTarget.style.borderColor = "#c2410c";
      e.currentTarget.style.boxShadow = "0 0 0 3px rgba(194,65,12,0.12)";
    }
  };
  const onBlurStyle = (e: React.FocusEvent<any>, hasError: boolean) => {
    if (!hasError) {
      e.currentTarget.style.borderColor = "rgba(61,43,31,0.18)";
      e.currentTarget.style.boxShadow = "none";
    }
  };

  if (!mounted) return null;

  const modal = (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ── Keyframe ── */}
          <style>{`@keyframes _spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>

          {/* ── Backdrop ── */}
          <motion.div
            key="quote-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeModal}
            style={{
              position: "fixed", inset: 0, zIndex: 9998,
              background: "rgba(18,12,8,0.95)",
            }}
          />

          {/* ── Panel ── */}
          <motion.div
            key="quote-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Request a Quote"
            initial={{ opacity: 0, scale: 0.95, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 28 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "fixed", inset: 0, zIndex: 9999,
              display: "flex", alignItems: "center", justifyContent: "center",
              padding: "20px", pointerEvents: "none",
            }}
          >
            <div
              onClick={e => e.stopPropagation()}
              style={{
                pointerEvents: "auto",
                width: "100%", maxWidth: "720px", maxHeight: "90vh",
                overflowY: "auto", scrollbarWidth: "none",
                background: "linear-gradient(148deg,#faf7f2 0%,#f3f0eb 55%,#ebe5dc 100%)",
                border: "1px solid rgba(61,43,31,0.13)",
                borderRadius: "20px",
                boxShadow: "0 36px 90px rgba(30,15,5,0.28), 0 2px 10px rgba(61,43,31,0.08)",
                padding: "clamp(28px, 5vw, 48px)",
                position: "relative",
                fontFamily: "Arial, Helvetica, sans-serif",
              }}
            >
              {/* Orange accent top line */}
              <div style={{
                position: "absolute", top: 0, left: "12%", right: "12%",
                height: "2px",
                background: "linear-gradient(90deg,transparent,#c2410c 40%,#ea580c 60%,transparent)",
                borderRadius: "0 0 2px 2px",
              }} />

              {/* ── Header ── */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "32px" }}>
                <div>
                  <p style={{ fontSize: "10px", letterSpacing: "0.22em", textTransform: "uppercase", color: "#c2410c", fontWeight: 700, marginBottom: "6px" }}>
                    Aevitas Ceramics
                  </p>
                  <h2 style={{ fontSize: "clamp(20px, 4vw, 30px)", fontWeight: 700, fontStyle: "italic", color: "#3D2B1F", lineHeight: 1.2, margin: 0, fontFamily: "Georgia,'Times New Roman',serif" }}>
                    Request a Quote
                  </h2>
                </div>

                {/* Close */}
                <button
                  onClick={closeModal} aria-label="Close"
                  style={{
                    width: "40px", height: "40px", borderRadius: "50%",
                    border: "1.5px solid rgba(61,43,31,0.2)",
                    background: "rgba(255,255,255,0.65)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: "pointer", flexShrink: 0, transition: "all 0.22s",
                    color: "#3D2B1F", marginLeft: "16px",
                  }}
                  onMouseEnter={e => { const b = e.currentTarget; b.style.background = "#3D2B1F"; b.style.color = "#F3F0EB"; b.style.transform = "rotate(90deg)"; }}
                  onMouseLeave={e => { const b = e.currentTarget; b.style.background = "rgba(255,255,255,0.65)"; b.style.color = "#3D2B1F"; b.style.transform = "rotate(0deg)"; }}
                >
                  <X size={16} strokeWidth={2.5} />
                </button>
              </div>

              {/* ── Success ── */}
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "32px 20px", textAlign: "center", gap: "16px" }}
                >
                  <CheckCircle2 size={52} color="#c2410c" strokeWidth={1.5} />
                  <h3 style={{ fontSize: "22px", fontStyle: "italic", color: "#3D2B1F", fontFamily: "Georgia,serif", margin: 0 }}>
                    Thank you for your inquiry!
                  </h3>
                  <p style={{ fontSize: "14px", color: "#3D2B1F", opacity: 0.62, maxWidth: "380px", lineHeight: 1.75, margin: 0 }}>
                    We've received your request and will get back to you within 24 hours with a tailored quote.
                  </p>
                  <button
                    onClick={closeModal}
                    style={{ marginTop: "10px", padding: "12px 32px", background: "#3D2B1F", color: "#F3F0EB", border: "none", borderRadius: "8px", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, cursor: "pointer" }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.8"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                  >
                    Close
                  </button>
                </motion.div>
              ) : (
                /* ── Form ── */
                <form onSubmit={handleSubmit} noValidate>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: "18px" }}>

                    <Field label="Name" required error={errors.name}>
                      <input ref={firstInputRef} type="text" placeholder="Your full name" value={form.name} onChange={handleChange("name")}
                        style={{ ...inputBase, borderColor: errors.name ? "#dc2626" : "rgba(61,43,31,0.18)" }}
                        onFocus={e => onFocusStyle(e, !!errors.name)} onBlur={e => onBlurStyle(e, !!errors.name)} />
                    </Field>

                    <Field label="Email" required error={errors.email}>
                      <input type="email" placeholder="your@email.com" value={form.email} onChange={handleChange("email")}
                        style={{ ...inputBase, borderColor: errors.email ? "#dc2626" : "rgba(61,43,31,0.18)" }}
                        onFocus={e => onFocusStyle(e, !!errors.email)} onBlur={e => onBlurStyle(e, !!errors.email)} />
                    </Field>

                    <Field label="Phone" required error={errors.phone}>
                      <input type="tel" placeholder="+91 00000 00000" value={form.phone} onChange={handleChange("phone")}
                        style={{ ...inputBase, borderColor: errors.phone ? "#dc2626" : "rgba(61,43,31,0.18)" }}
                        onFocus={e => onFocusStyle(e, !!errors.phone)} onBlur={e => onBlurStyle(e, !!errors.phone)} />
                    </Field>

                    <Field label="Country" required error={errors.country}>
                      <input type="text" placeholder="Your country" value={form.country} onChange={handleChange("country")}
                        style={{ ...inputBase, borderColor: errors.country ? "#dc2626" : "rgba(61,43,31,0.18)" }}
                        onFocus={e => onFocusStyle(e, !!errors.country)} onBlur={e => onBlurStyle(e, !!errors.country)} />
                    </Field>

                    <Field label="City / State" required error={errors.cityState}>
                      <input type="text" placeholder="Your city or state" value={form.cityState} onChange={handleChange("cityState")}
                        style={{ ...inputBase, borderColor: errors.cityState ? "#dc2626" : "rgba(61,43,31,0.18)" }}
                        onFocus={e => onFocusStyle(e, !!errors.cityState)} onBlur={e => onBlurStyle(e, !!errors.cityState)} />
                    </Field>

                    <Field label="Subject" required={false}>
                      <input type="text" placeholder="e.g. Bulk tile order inquiry" value={form.subject} onChange={handleChange("subject")}
                        style={{ ...inputBase }}
                        onFocus={e => onFocusStyle(e, false)} onBlur={e => onBlurStyle(e, false)} />
                    </Field>
                  </div>

                  {/* Message — full width */}
                  <div style={{ marginTop: "18px" }}>
                    <Field label="Message" required={false}>
                      <textarea placeholder="Tell us about your project, tile preferences, quantity…" value={form.message} onChange={handleChange("message")} rows={4}
                        style={{ ...inputBase, height: "130px", padding: "14px 16px", resize: "none", lineHeight: 1.6 }}
                        onFocus={e => onFocusStyle(e, false)} onBlur={e => onBlurStyle(e, false)} />
                    </Field>
                  </div>

                  {/* Divider */}
                  <div style={{ height: "1px", background: "rgba(61,43,31,0.1)", margin: "26px 0" }} />

                  {/* Action buttons */}
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px", flexWrap: "wrap" }}>
                    <button type="button" onClick={closeModal}
                      style={{ padding: "13px 28px", background: "transparent", border: "1.5px solid rgba(61,43,31,0.28)", borderRadius: "10px", color: "#3D2B1F", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}
                      onMouseEnter={e => { e.currentTarget.style.background = "rgba(61,43,31,0.08)"; e.currentTarget.style.borderColor = "#3D2B1F"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(61,43,31,0.28)"; }}>
                      Close
                    </button>
                    <button type="submit" disabled={isSubmitting}
                      style={{ padding: "13px 32px", background: "linear-gradient(135deg,#c2410c 0%,#9a3412 100%)", border: "none", borderRadius: "10px", color: "#fff", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, cursor: isSubmitting ? "not-allowed" : "pointer", display: "flex", alignItems: "center", gap: "8px", transition: "all 0.22s", boxShadow: "0 4px 22px rgba(194,65,12,0.32)", opacity: isSubmitting ? 0.75 : 1 }}
                      onMouseEnter={e => { if (!isSubmitting) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(194,65,12,0.44)"; }}}
                      onMouseLeave={e => { if (!isSubmitting) { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 22px rgba(194,65,12,0.32)"; }}}>
                      {isSubmitting
                        ? <><Loader2 size={14} style={{ animation: "_spin 1s linear infinite" }} /> Sending…</>
                        : <><Send size={14} /> Submit</>}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  // Render into a portal so React tree conflicts are avoided
  return createPortal(modal, document.body);
}

/* ── Field wrapper ── */
function Field({ label, required, error, children }: { label: string; required: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label style={{ fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, color: error ? "#dc2626" : "#3D2B1F", opacity: error ? 1 : 0.55 }}>
        {label}{required && <span style={{ color: "#c2410c", marginLeft: "3px" }}>*</span>}
      </label>
      {children}
      {error && (
        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: "11px", color: "#dc2626", margin: 0 }}>
          {error}
        </motion.p>
      )}
    </div>
  );
}
