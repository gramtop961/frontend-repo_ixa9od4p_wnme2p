import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const hsl = (h, s, l) => `hsl(${h} ${s}% ${l}%)`;

const Testimonial = ({ quote, name, role }) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="rounded-2xl p-6"
    style={{ backgroundColor: 'hsl(0 0% 100% / 0.05)', border: '1px solid hsl(0 0% 100% / 0.1)' }}
  >
    <Quote className="mb-3 h-6 w-6" style={{ color: hsl(48, 92, 48) }} />
    <p className="mb-4 text-sm" style={{ color: 'hsl(0 0% 100% / 0.85)' }}>
      “{quote}”
    </p>
    <div className="text-sm" style={{ color: 'hsl(0 0% 100% / 0.6)' }}>
      <span className="font-medium" style={{ color: 'hsl(0 0% 100% / 0.85)' }}>
        {name}
      </span>{' '}
      — {role}
    </div>
  </motion.div>
);

export default function Trust() {
  return (
    <section id="trust" className="relative">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-3 text-3xl font-semibold sm:text-4xl" style={{ color: hsl(0, 0, 100) }}>
          Trusted by 1000+ professionals and growing startups
        </h2>
        <p className="mb-10 max-w-2xl text-sm" style={{ color: 'hsl(0 0% 100% / 0.7)' }}>
          Join a thriving community building the future of work.
        </p>

        {/* Client logos (placeholders) */}
        <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-12 rounded-lg"
              style={{ backgroundColor: 'hsl(0 0% 100% / 0.06)', border: '1px solid hsl(0 0% 100% / 0.08)' }}
            />
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Testimonial quote="Spaces helped us scale our startup without worrying about office management." name="Sarah" role="Founder, TechGrow" />
          <Testimonial quote="The flexibility and amenities are perfect for our hybrid team." name="David" role="COO, BrightLabs" />
          <Testimonial quote="Beautiful spaces and a friendly community that keeps us inspired." name="Maya" role="Product Lead, NovaWorks" />
        </div>

        {/* Rating hint */}
        <div className="mt-8 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs" style={{ backgroundColor: 'hsl(0 0% 100% / 0.06)' }}>
          <Star className="h-4 w-4" style={{ color: hsl(48, 92, 48) }} />
          <span style={{ color: 'hsl(0 0% 100% / 0.7)' }}>4.9/5 average member satisfaction</span>
        </div>
      </div>
    </section>
  );
}
