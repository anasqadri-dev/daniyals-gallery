"use client";

import { motion } from "framer-motion";
import { Camera, Lightbulb, Clock, Users, Heart, Plane } from "lucide-react";

const reasons = [
  {
    icon: Camera,
    title: "Professional Equipment",
    description:
      "Top-of-the-line cameras, lenses, and lighting equipment for unmatched quality.",
  },
  {
    icon: Lightbulb,
    title: "Creative Storytelling",
    description:
      "Every wedding is a unique story, captured with artistic vision and creativity.",
  },
  {
    icon: Clock,
    title: "Fast Delivery",
    description:
      "Edited photos delivered within 2-3 weeks, films within 4-6 weeks.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    description:
      "4+ years of experience covering events of all scales, from intimate to grand.",
  },
  {
    icon: Heart,
    title: "Customer Satisfaction",
    description:
      "100+ happy clients and counting. Your satisfaction is our priority.",
  },
  {
    icon: Plane,
    title: "Drone Coverage",
    description:
      "Stunning aerial shots with professional drone equipment included in all packages.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-[#0B0B0B]" id="why-us">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold gold-text mb-4">
            Why Choose Us
          </h2>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">
            What sets us apart in wedding photography
          </p>
        </motion.div>

        <ul className="max-w-3xl mx-auto divide-y divide-[rgba(255,255,255,.08)]">
          {reasons.map((reason, index) => (
            <motion.li
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="flex items-center gap-3 py-2.5"
            >
              <reason.icon size={16} className="text-[#C9A227] flex-shrink-0" />
              <span className="text-white text-sm md:text-base">
                {reason.title}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
