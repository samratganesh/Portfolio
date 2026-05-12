import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { PROFILE, SOCIALS } from "@/lib/portfolioData";
import { Send, Loader2, Mail, Phone, MapPin } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in name, email and message.");
      return;
    }
    const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailRe.test(form.email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim() || null,
        message: form.message.trim(),
      });
      toast.success("Message sent — I'll get back to you soon.");
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      const detail =
        err?.response?.data?.detail?.[0]?.msg ||
        err?.response?.data?.detail ||
        "Something went wrong. Please try again.";
      toast.error(typeof detail === "string" ? detail : "Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative py-24 md:py-32 px-5 md:px-10 max-w-7xl mx-auto border-t border-zinc-900"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="mono-label mb-3">// 06 · talk</p>
          <h2 className="font-display text-3xl md:text-5xl font-black tracking-tighter text-white leading-[1.05]">
            Have a project?
            <br />
            <span className="text-[#D97757]">Let's build it.</span>
          </h2>
          <p className="text-zinc-400 mt-6 max-w-md leading-relaxed">
            I'm currently open to full-stack and AI engineering internships,
            and freelance web projects. Reach out — I respond fast.
          </p>

          <div className="mt-10 space-y-4">
            <a
              href={`mailto:${PROFILE.email}`}
              data-testid="contact-email-link"
              className="brutal-link flex items-center gap-3 group"
            >
              <Mail size={16} className="text-[#D97757]" />
              <span className="font-mono text-sm">{PROFILE.email}</span>
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
              data-testid="contact-phone-link"
              className="brutal-link flex items-center gap-3"
            >
              <Phone size={16} className="text-[#D97757]" />
              <span className="font-mono text-sm">{PROFILE.phone}</span>
            </a>
            <div className="flex items-center gap-3 text-zinc-400">
              <MapPin size={16} className="text-[#D97757]" />
              <span className="font-mono text-sm">{PROFILE.location}</span>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {SOCIALS.filter((s) => !["Email", "Phone"].includes(s.label)).map(
              (s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  data-testid={`social-${s.label.toLowerCase()}`}
                  className="font-mono text-[11px] tracking-[0.18em] uppercase px-3 py-2 border border-zinc-800 text-zinc-300 hover:border-[#D97757] hover:text-[#D97757] transition-colors"
                >
                  {s.label}
                </a>
              )
            )}
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          data-testid="contact-form"
          className="lg:col-span-7 border border-zinc-900 bg-zinc-950 p-7 md:p-10 space-y-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="mono-label block mb-2" htmlFor="c-name">
                Name *
              </label>
              <input
                id="c-name"
                data-testid="contact-input-name"
                type="text"
                value={form.name}
                onChange={update("name")}
                required
                maxLength={120}
                className="w-full bg-black border border-zinc-800 px-4 py-3 text-white font-mono text-sm focus:outline-none focus:border-[#D97757] transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="mono-label block mb-2" htmlFor="c-email">
                Email *
              </label>
              <input
                id="c-email"
                data-testid="contact-input-email"
                type="email"
                value={form.email}
                onChange={update("email")}
                required
                className="w-full bg-black border border-zinc-800 px-4 py-3 text-white font-mono text-sm focus:outline-none focus:border-[#D97757] transition-colors"
                placeholder="you@company.com"
              />
            </div>
          </div>

          <div>
            <label className="mono-label block mb-2" htmlFor="c-subject">
              Subject
            </label>
            <input
              id="c-subject"
              data-testid="contact-input-subject"
              type="text"
              value={form.subject}
              onChange={update("subject")}
              maxLength={200}
              className="w-full bg-black border border-zinc-800 px-4 py-3 text-white font-mono text-sm focus:outline-none focus:border-[#D97757] transition-colors"
              placeholder="What's this about?"
            />
          </div>

          <div>
            <label className="mono-label block mb-2" htmlFor="c-message">
              Message *
            </label>
            <textarea
              id="c-message"
              data-testid="contact-input-message"
              value={form.message}
              onChange={update("message")}
              required
              rows={6}
              maxLength={4000}
              className="w-full bg-black border border-zinc-800 px-4 py-3 text-white font-mono text-sm focus:outline-none focus:border-[#D97757] resize-y transition-colors"
              placeholder="Tell me about the project, role, or idea..."
            />
            <p className="mono-label mt-1.5 text-right">
              {form.message.length}/4000
            </p>
          </div>

          <button
            type="submit"
            data-testid="contact-submit-button"
            disabled={loading}
            className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#D97757] text-black font-mono text-xs tracking-[0.2em] uppercase hover:bg-[#E88B6E] transition-colors disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={14} className="animate-spin" /> Sending...
              </>
            ) : sent ? (
              <>Sent · send another</>
            ) : (
              <>
                Send message <Send size={14} />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
