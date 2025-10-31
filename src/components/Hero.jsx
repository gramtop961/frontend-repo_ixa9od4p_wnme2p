import React from 'react';
import { motion } from 'framer-motion';
import Spline from '@splinetool/react-spline';
import { ArrowRight } from 'lucide-react';

const hsl = (h, s, l) => `hsl(${h} ${s}% ${l}%)`;

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[80vh] w-full overflow-hidden">
      {/* Background Spline */}
      <div className="absolute inset-0">{/* do not set negative z-index */}
        <Spline
          scene="https://prod.spline.design/cEecEwR6Ehj4iT8T/scene.splinecode"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Gradient overlay - pointer events disabled so Spline remains interactive */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, hsl(0 0% 0% / 0.70) 0%, hsl(0 0% 0% / 0.70) 40%, hsl(0 0% 0% / 0.85) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 py-28 text-center sm:py-36">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 inline-flex items-center rounded-full px-3 py-1 text-sm"
          style={{
            color: hsl(48, 92, 48),
            backgroundColor: 'hsl(48 92% 48% / 0.12)',
            border: '1px solid hsl(48 92% 48% / 0.2)',
          }}
        >
          Premium Workspaces for Modern Teams
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mb-4 text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl"
          style={{ color: hsl(0, 0, 100) }}
        >
          Find Your Perfect Workspace
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto mb-8 max-w-2xl text-base sm:text-lg"
          style={{ color: 'hsl(0 0% 100% / 0.8)' }}
        >
          Flexible coworking, private offices, and virtual spaces designed for professionals and startups.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="https://calendly.com/itzmeperi/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2"
            style={{
              backgroundColor: hsl(48, 92, 48),
              color: hsl(0, 0, 0),
              boxShadow: '0 8px 30px hsl(48 92% 48% / 0.45)',
            }}
          >
            Book a Tour
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
          <a
            href="#locations"
            className="inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition-opacity"
            style={{
              color: hsl(0, 0, 100),
              backgroundColor: 'hsl(0 0% 100% / 0.08)',
              border: '1px solid hsl(0 0% 100% / 0.15)',
            }}
          >
            Explore Our Locations
          </a>
        </motion.div>
      </div>
    </section>
  );
}
