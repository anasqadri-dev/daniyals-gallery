"use client";

import { motion } from "framer-motion";
import {
  Camera,
  Video,
  Clapperboard,
  Plane,
  Heart,
  Sun,
  Cake,
  Building2,
  Package,
  Instagram,
} from "lucide-react";

const services = [
  {
    icon: Camera,
    title: "Photography",
    description: "Complete event-day coverage with an artistic, candid eye.",
  },
  {
    icon: Clapperboard,
    title: "Cinematography",
    description:
      "Cinematic films that capture your story in motion, not just moments.",
  },
  {
    icon: Video,
    title: "Highlight Films",
    description: "Short, emotive edits that recap the day's biggest moments.",
  },
  {
    icon: Plane,
    title: "Drone Coverage",
    description:
      "Breathtaking aerial shots that add scale and grandeur to the album.",
  },
  {
    icon: Heart,
    title: "Pre-Wedding Shoots",
    description: "Romantic couple sessions at locations that suit your story.",
  },
  {
    icon: Sun,
    title: "Outdoor Shoots",
    description: "Natural light photography in beautiful open settings.",
  },
  {
    icon: Cake,
    title: "Birthday Coverage",
    description: "Professional coverage for milestone birthday celebrations.",
  },
  {
    icon: Building2,
    title: "Corporate Events",
    description: "Clean, professional coverage for corporate gatherings.",
  },
  {
    icon: Package,
    title: "Product Photography",
    description: "High-quality product shots for your brand or business.",
  },
  {
    icon: Instagram,
    title: "Social Media Reels",
    description: "Trendy, engaging reels edited for Instagram and beyond.",
  },
];

export function Services() {
  return (
    <section className="section-padding" id="services">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2
            className="text-4xl md:text-5xl font-bold gold-text mb-4"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Our Services
          </h2>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">
            Comprehensive photography and videography services tailored to your
            needs
          </p>
        </motion.div>

        <ul className="max-w-3xl mx-auto divide-y divide-[rgba(255,255,255,.08)]">
          {services.map((service, index) => (
            <motion.li
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              className="flex items-center gap-3 py-2.5"
            >
              <service.icon
                size={16}
                className="text-[#C9A227] flex-shrink-0"
              />
              <span className="text-white text-sm md:text-base">
                {service.title}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
