import React from 'react';
import { motion } from 'framer-motion';
import { Users, Building2, Mail, Wifi, Calendar, Shield, Coffee, Printer, Network } from 'lucide-react';

const hsl = (h, s, l) => `hsl(${h} ${s}% ${l}%)`;

const Card = ({ title, desc, icon: Icon }) => (
  <motion.div
    whileHover={{ y: -6 }}
    className="group rounded-2xl p-6 transition-all"
    style={{
      background: 'linear-gradient(180deg, hsl(0 0% 9% / 0.7), hsl(0 0% 6% / 0.7))',
      border: '1px solid hsl(0 0% 100% / 0.1)',
    }}
  >
    <div
      className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl"
      style={{
        backgroundColor: 'hsl(48 92% 48% / 0.12)',
        color: hsl(48, 92, 48),
        border: '1px solid hsl(48 92% 48% / 0.2)',
      }}
    >
      <Icon className="h-6 w-6" />
    </div>
    <h3 className="mb-2 text-xl font-semibold" style={{ color: hsl(0, 0, 100) }}>
      {title}
    </h3>
    <p className="text-sm leading-relaxed" style={{ color: 'hsl(0 0% 100% / 0.7)' }}>
      {desc}
    </p>
  </motion.div>
);

const FeatureItem = ({ icon: Icon, title }) => (
  <div className="flex items-center gap-3">
    <div
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg"
      style={{ backgroundColor: 'hsl(0 0% 100% / 0.06)', border: '1px solid hsl(0 0% 100% / 0.1)' }}
    >
      <Icon className="h-5 w-5" style={{ color: hsl(48, 92, 48) }} />
    </div>
    <span style={{ color: 'hsl(0 0% 100% / 0.85)' }}>{title}</span>
  </div>
);

export default function Offerings() {
  return (
    <section id="offerings" className="relative">
      <div className="mx-auto max-w-6xl px-6 py-20">
        {/* Workspace Options */}
        <div className="mb-12">
          <h2 className="mb-3 text-3xl font-semibold sm:text-4xl" style={{ color: hsl(0, 0, 100) }}>
            Workspace Options
          </h2>
          <p className="max-w-2xl text-sm" style={{ color: 'hsl(0 0% 100% / 0.7)' }}>
            Choose a plan that fits your workflow — scale up or down anytime.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card
            title="Coworking Spaces"
            desc="Collaborative environments for freelancers and small teams."
            icon={Users}
          />
          <Card
            title="Private Offices"
            desc="Fully furnished, secure, and customizable private offices."
            icon={Building2}
          />
          <Card
            title="Virtual Offices"
            desc="Professional address and business services without physical space."
            icon={Mail}
          />
        </div>

        {/* Benefits */}
        <div id="benefits" className="mt-20">
          <h3 className="mb-6 text-2xl font-semibold" style={{ color: hsl(0, 0, 100) }}>
            Why Choose Spacesworks
          </h3>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            <Card title="Flexible Membership" desc="Monthly, quarterly, yearly plans." icon={Calendar} />
            <Card title="Prime Locations" desc="Accessible business hubs." icon={Building2} />
            <Card title="24/7 Access" desc="Secure entry for members." icon={Shield} />
            <Card title="Community & Events" desc="Network with peers." icon={Users} />
          </div>
        </div>

        {/* Features */}
        <div id="features" className="mt-20 grid grid-cols-1 items-start gap-10 md:grid-cols-2">
          <div>
            <h3 className="mb-4 text-2xl font-semibold" style={{ color: hsl(0, 0, 100) }}>
              Premium Amenities
            </h3>
            <p className="mb-6 text-sm" style={{ color: 'hsl(0 0% 100% / 0.7)' }}>
              Focus on your business while we handle the rest.
            </p>
            <div className="grid grid-cols-1 gap-4">
              <FeatureItem icon={Wifi} title="High-Speed WiFi" />
              <FeatureItem icon={Building2} title="Meeting & Conference Rooms" />
              <FeatureItem icon={Coffee} title="Lounges & Cafeteria" />
              <FeatureItem icon={Printer} title="Printing & Mail Handling" />
              <FeatureItem icon={Network} title="Community Events & Networking" />
            </div>
          </div>
          <div
            className="aspect-[16/10] w-full rounded-2xl"
            style={{
              background:
                'radial-gradient(1200px 400px at 0% 0%, hsl(48 92% 48% / 0.25), transparent 60%), linear-gradient(180deg, hsl(0 0% 9%), hsl(0 0% 6%))',
              border: '1px solid hsl(0 0% 100% / 0.08)',
            }}
          />
        </div>

        {/* Locations anchor for smooth scroll target */}
        <div id="locations" className="mt-20 rounded-2xl p-8" style={{ background: 'hsl(0 0% 100% / 0.04)' }}>
          <h3 className="mb-3 text-2xl font-semibold" style={{ color: hsl(0, 0, 100) }}>
            Explore Our Locations
          </h3>
          <p className="max-w-2xl text-sm" style={{ color: 'hsl(0 0% 100% / 0.7)' }}>
            Multiple hubs across the city with easy connectivity. Get in touch and we’ll recommend the best fit for your team.
          </p>
        </div>
      </div>
    </section>
  );
}
