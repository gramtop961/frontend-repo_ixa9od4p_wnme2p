import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Instagram } from 'lucide-react';

const hsl = (h, s, l) => `hsl(${h} ${s}% ${l}%)`;

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', requirement: 'Coworking' });
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    // Simple client-side validation
    if (!form.name || !form.email) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative">
      <div className="mx-auto max-w-6xl px-6 py-20">
        {/* Lead Capture */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-3 text-3xl font-semibold sm:text-4xl" style={{ color: hsl(0, 0, 100) }}>
            Let's Help You Find Your Space
          </h2>
          <p className="mb-8 text-sm" style={{ color: 'hsl(0 0% 100% / 0.7)' }}>
            Share a few details and our team will reach out with tailored options.
          </p>

          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 gap-4 rounded-2xl p-6 sm:grid-cols-2"
            style={{ backgroundColor: 'hsl(0 0% 100% / 0.04)', border: '1px solid hsl(0 0% 100% / 0.08)' }}
          >
            <div className="flex flex-col text-left">
              <label className="mb-1 text-xs" style={{ color: 'hsl(0 0% 100% / 0.7)' }}>
                Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={onChange}
                required
                className="rounded-lg border bg-transparent px-3 py-2 outline-none"
                style={{ borderColor: 'hsl(0 0% 100% / 0.15)', color: 'hsl(0 0% 100%)' }}
                placeholder="Your name"
              />
            </div>
            <div className="flex flex-col text-left">
              <label className="mb-1 text-xs" style={{ color: 'hsl(0 0% 100% / 0.7)' }}>
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={onChange}
                required
                className="rounded-lg border bg-transparent px-3 py-2 outline-none"
                style={{ borderColor: 'hsl(0 0% 100% / 0.15)', color: 'hsl(0 0% 100%)' }}
                placeholder="you@company.com"
              />
            </div>
            <div className="flex flex-col text-left sm:col-span-1">
              <label className="mb-1 text-xs" style={{ color: 'hsl(0 0% 100% / 0.7)' }}>
                Company
              </label>
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={onChange}
                className="rounded-lg border bg-transparent px-3 py-2 outline-none"
                style={{ borderColor: 'hsl(0 0% 100% / 0.15)', color: 'hsl(0 0% 100%)' }}
                placeholder="Company name"
              />
            </div>
            <div className="flex flex-col text-left sm:col-span-1">
              <label className="mb-1 text-xs" style={{ color: 'hsl(0 0% 100% / 0.7)' }}>
                Requirement
              </label>
              <select
                name="requirement"
                value={form.requirement}
                onChange={onChange}
                className="rounded-lg border bg-transparent px-3 py-2 outline-none"
                style={{ borderColor: 'hsl(0 0% 100% / 0.15)', color: 'hsl(0 0% 100%)' }}
              >
                <option value="Coworking" style={{ color: 'black' }}>Coworking</option>
                <option value="Private Office" style={{ color: 'black' }}>Private Office</option>
                <option value="Virtual Office" style={{ color: 'black' }}>Virtual Office</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full rounded-full px-5 py-3 text-sm font-medium"
                style={{ backgroundColor: hsl(48, 92, 48), color: hsl(0, 0, 0) }}
              >
                Submit Inquiry
              </button>
            </div>
            {submitted && (
              <div className="sm:col-span-2 text-sm" style={{ color: 'hsl(0 0% 100% / 0.8)' }}>
                Thanks! We’ll reach out shortly.
              </div>
            )}
          </motion.form>
        </div>

        {/* FAQ */}
        <div id="faq" className="mx-auto mt-16 max-w-3xl">
          <h3 className="mb-4 text-2xl font-semibold" style={{ color: hsl(0, 0, 100) }}>
            Frequently Asked Questions
          </h3>
          <div className="divide-y" style={{ borderColor: 'hsl(0 0% 100% / 0.12)' }}>
            <details className="group py-4">
              <summary className="cursor-pointer list-none text-sm" style={{ color: 'hsl(0 0% 100% / 0.85)' }}>
                What's included in the membership?
              </summary>
              <p className="mt-2 text-sm" style={{ color: 'hsl(0 0% 100% / 0.7)' }}>
                Access to shared spaces, WiFi, utilities, housekeeping, and discounts on meeting rooms and events.
              </p>
            </details>
            <details className="group py-4">
              <summary className="cursor-pointer list-none text-sm" style={{ color: 'hsl(0 0% 100% / 0.85)' }}>
                Can I upgrade or downgrade my plan anytime?
              </summary>
              <p className="mt-2 text-sm" style={{ color: 'hsl(0 0% 100% / 0.7)' }}>
                Yes, switch plans with ease. Our team will guide you through the process.
              </p>
            </details>
            <details className="group py-4">
              <summary className="cursor-pointer list-none text-sm" style={{ color: 'hsl(0 0% 100% / 0.85)' }}>
                Do you offer day passes or trial access?
              </summary>
              <p className="mt-2 text-sm" style={{ color: 'hsl(0 0% 100% / 0.7)' }}>
                We offer flexible day passes and trial options depending on availability.
              </p>
            </details>
            <details className="group py-4">
              <summary className="cursor-pointer list-none text-sm" style={{ color: 'hsl(0 0% 100% / 0.85)' }}>
                Are utilities and Wi-Fi included?
              </summary>
              <p className="mt-2 text-sm" style={{ color: 'hsl(0 0% 100% / 0.7)' }}>
                Yes, all essential utilities and high-speed WiFi are included in your membership.
              </p>
            </details>
            <details className="group py-4">
              <summary className="cursor-pointer list-none text-sm" style={{ color: 'hsl(0 0% 100% / 0.85)' }}>
                Can I bring my team members?
              </summary>
              <p className="mt-2 text-sm" style={{ color: 'hsl(0 0% 100% / 0.7)' }}>
                Absolutely. Add team members to your plan and enjoy collaborative spaces together.
              </p>
            </details>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 border-t pt-8" style={{ borderColor: 'hsl(0 0% 100% / 0.08)' }}>
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-sm" style={{ color: 'hsl(0 0% 100% / 0.6)' }}>
              <span className="font-semibold" style={{ color: 'hsl(0 0% 100% / 0.85)' }}>
                Spacesworks
              </span>{' '}
              — Premium coworking & private offices
            </div>
            <nav className="flex items-center gap-4 text-sm" style={{ color: 'hsl(0 0% 100% / 0.75)' }}>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
              <a href="#terms">Terms</a>
              <a href="#privacy">Privacy</a>
            </nav>
            <div className="flex items-center gap-3">
              <a
                aria-label="LinkedIn"
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full"
                style={{ backgroundColor: 'hsl(0 0% 100% / 0.06)' }}
              >
                <Linkedin style={{ color: 'hsl(0 0% 100% / 0.85)' }} className="h-4 w-4" />
              </a>
              <a
                aria-label="Instagram"
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full"
                style={{ backgroundColor: 'hsl(0 0% 100% / 0.06)' }}
              >
                <Instagram style={{ color: 'hsl(0 0% 100% / 0.85)' }} className="h-4 w-4" />
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Sticky CTA */}
      <a
        href="https://calendly.com/itzmeperi/30min"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-20 inline-flex items-center rounded-full px-4 py-2 text-sm font-medium shadow-lg"
        style={{ backgroundColor: hsl(48, 92, 48), color: hsl(0, 0, 0) }}
      >
        Book a Tour
      </a>
    </section>
  );
}
