"use client";

import { useState } from "react";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { ContactSubject } from "@/lib/types";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.enum(["opportunity", "collaboration", "consulting", "other"]),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

type FormData = z.infer<typeof schema>;
type FormState = "idle" | "loading" | "success" | "error";
type FieldErrors = Partial<Record<keyof FormData, string>>;

const subjects: { value: ContactSubject; label: string }[] = [
  { value: "opportunity", label: "Job Opportunity" },
  { value: "collaboration", label: "Collaboration" },
  { value: "consulting", label: "Consulting" },
  { value: "other", label: "Other" },
];

const inputClass =
  "w-full rounded-lg border border-[var(--clr-border)] bg-[var(--clr-surface-up)] px-4 py-2.5 text-sm text-[var(--clr-text)] placeholder:text-[var(--clr-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--clr-accent)] focus:border-transparent transition-colors";

const errorClass = "mt-1 text-xs text-red-500";

export function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    subject: "opportunity",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<FormState>("idle");

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: FieldErrors = {};
      for (const [k, v] of Object.entries(result.error.flatten().fieldErrors)) {
        fieldErrors[k as keyof FormData] = v?.[0];
      }
      setErrors(fieldErrors);
      return;
    }

    setState("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      if (!res.ok) throw new Error("Request failed");
      setState("success");
    } catch {
      setState("error");
    }
  };

  return (
    <AnimatePresence mode="wait">
      {state === "success" ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-4 py-12 text-center"
        >
          <CheckCircle size={48} className="text-emerald-500" />
          <h3 className="text-lg font-semibold text-[var(--clr-text)]" style={{ fontFamily: "var(--font-display-var)" }}>
            Message sent!
          </h3>
          <p className="text-sm text-[var(--clr-muted)] max-w-xs">
            Thanks for reaching out. I&apos;ll get back to you within a few days.
          </p>
          <button
            onClick={() => { setState("idle"); setForm({ name: "", email: "", subject: "opportunity", message: "" }); }}
            className="text-sm text-[var(--clr-accent)] hover:underline"
          >
            Send another message
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[var(--clr-muted)] mb-1.5" htmlFor="name">Name</label>
              <input id="name" type="text" placeholder="Your name" value={form.name} onChange={set("name")} className={inputClass} />
              {errors.name && <p className={errorClass}>{errors.name}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--clr-muted)] mb-1.5" htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} className={inputClass} />
              {errors.email && <p className={errorClass}>{errors.email}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--clr-muted)] mb-1.5" htmlFor="subject">Subject</label>
            <select id="subject" value={form.subject} onChange={set("subject")} className={inputClass}>
              {subjects.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--clr-muted)] mb-1.5" htmlFor="message">Message</label>
            <textarea
              id="message"
              rows={5}
              placeholder="Tell me about your project, idea, or opportunity..."
              value={form.message}
              onChange={set("message")}
              className={inputClass}
            />
            {errors.message && <p className={errorClass}>{errors.message}</p>}
          </div>

          {state === "error" && (
            <div className="flex items-center gap-2 text-sm text-red-500 bg-red-50 dark:bg-red-950/30 rounded-lg px-4 py-2.5">
              <AlertCircle size={16} />
              Something went wrong. Please try again or email me directly.
            </div>
          )}

          <Button type="submit" disabled={state === "loading"} className="w-full sm:w-auto" size="lg">
            {state === "loading" ? (
              <><Loader2 size={16} className="animate-spin" /> Sending…</>
            ) : (
              <><Send size={16} /> Send Message</>
            )}
          </Button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
