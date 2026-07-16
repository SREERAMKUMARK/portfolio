import { useState } from "react";
import {
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineMapPin,
  HiOutlineDocumentArrowDown,
  HiOutlinePaperAirplane,
} from "react-icons/hi2";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SectionReveal from "./SectionReveal";
import { profile } from "../data/portfolioData";

const contactDetails = [
  { icon: HiOutlineEnvelope, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: HiOutlinePhone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: FaGithub, label: "GitHub", value: "View profile", href: profile.github },
  { icon: FaLinkedin, label: "LinkedIn", value: "View profile", href: profile.linkedin },
  { icon: HiOutlineMapPin, label: "Location", value: profile.location, href: null },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sent");
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "Website visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-padding py-24 sm:py-32">
      <div className="container-max">
        <SectionReveal className="mb-14 max-w-2xl">
          <span className="eyebrow">Contact</span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-secondary-900 dark:text-white sm:text-4xl">
            Let's build something together
          </h2>
          <p className="mt-4 text-secondary-600 dark:text-secondary-300">
            Open to internship and full-time software engineering opportunities. Reach out and I'll get back to you soon.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <SectionReveal className="space-y-4 lg:col-span-2" delay={0.05}>
            {contactDetails.map((detail) => {
              const Icon = detail.icon;
              const content = (
                <div className="card flex items-center gap-4 p-5 transition-colors hover:border-primary-400/40">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-accent-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-secondary-400">{detail.label}</p>
                    <p className="text-sm font-medium text-secondary-800 dark:text-secondary-100 break-all">
                      {detail.value}
                    </p>
                  </div>
                </div>
              );
              return detail.href ? (
                <a key={detail.label} href={detail.href} target="_blank" rel="noreferrer">
                  {content}
                </a>
              ) : (
                <div key={detail.label}>{content}</div>
              );
            })}

            <a href={profile.resumeUrl} download className="btn-primary w-full">
              <HiOutlineDocumentArrowDown className="h-4 w-4" />
              Download Resume
            </a>
          </SectionReveal>

          <SectionReveal className="card p-8 sm:p-10 lg:col-span-3" delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-secondary-700 dark:text-secondary-200">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-secondary-900/10 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-3 text-sm text-secondary-900 dark:text-white placeholder:text-secondary-400 outline-none transition-colors focus:border-primary-400"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-secondary-700 dark:text-secondary-200">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@email.com"
                    className="w-full rounded-xl border border-secondary-900/10 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-3 text-sm text-secondary-900 dark:text-white placeholder:text-secondary-400 outline-none transition-colors focus:border-primary-400"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-secondary-700 dark:text-secondary-200">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or project..."
                  className="w-full resize-none rounded-xl border border-secondary-900/10 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-3 text-sm text-secondary-900 dark:text-white placeholder:text-secondary-400 outline-none transition-colors focus:border-primary-400"
                />
              </div>

              <button type="submit" className="btn-primary w-full sm:w-auto">
                <HiOutlinePaperAirplane className="h-4 w-4" />
                Send Message
              </button>

              {status === "sent" && (
                <p className="text-sm font-medium text-primary-600 dark:text-accent-400">
                  Opening your email client to send the message — thank you for reaching out!
                </p>
              )}
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
