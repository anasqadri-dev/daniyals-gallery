"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";

const stats = [
  { value: 100, suffix: "+", label: "Happy Clients" },
  { value: 4, suffix: "+", label: "Years Experience" },
  { value: 1000, suffix: "+", label: "Events Covered" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const steps = 60;
          const stepValue = value / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += stepValue;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-serif font-bold gold-text mb-2">
        {count}
        {suffix}
      </div>
      <div className="text-[#A0A0A0] text-sm uppercase tracking-wider">
        {stats.find((s) => s.value === value)?.label}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section className="section-padding bg-[#151515]" id="about">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative w-full aspect-[3/4] max-w-md mx-auto">
              <Image
                src="/images/about/daniyal-portrait.webp"
                alt="Daniyal - Professional Wedding Photographer"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 border-2 border-[#C9A227] -m-4 -z-10" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold gold-text mb-6">
              About Daniyal
            </h2>
            <div className="space-y-4 text-[#A0A0A0] leading-relaxed">
              <p>
                With over 4+ years of experience in wedding photography, I have
                had the privilege of capturing love stories across Pakistan. My
                passion lies in preserving the most precious moments of your
                special day with artistic excellence and cinematic flair.
              </p>
              <p>
                Every wedding is unique, and I believe in telling each story
                with authenticity and creativity. From the vibrant colors of
                Mehndi to the emotional moments of Baraat and the elegance of
                Walima, I ensure no detail goes unnoticed.
              </p>
              <p>
                My approach combines candid photography with carefully directed
                portraits, resulting in a complete narrative that you'll
                treasure forever. I use professional-grade equipment and the
                latest techniques to deliver stunning results.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-8 mt-12">
              {stats.map((stat) => (
                <AnimatedCounter
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}