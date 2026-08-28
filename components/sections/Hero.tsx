"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

export function Hero() {
  const handleWhatsAppClick = () => {
    window.open(
      "https://wa.me/923155548493?text=Hello%20Daniyal,%0A%0AI%20would%20like%20to%20inquire%20about%20wedding%20photography.",
      "_blank"
    );
  };

  return (
    <section className="relative h-screen overflow-hidden">
      <div className="absolute inset-0 bg-black/60 z-10" />

      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="/images/hero.webp"
          alt="Daniyal's Gallery - Wedding Photography and Films"
          fill
          priority
          className="object-cover grayscale"
          sizes="100vw"
        />
      </motion.div>

      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold gold-text mb-3 tracking-wide"
        >
          DANIYAL&apos;S GALLERY
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="font-sans text-sm md:text-base text-white/70 font-light uppercase tracking-[0.35em] mb-8"
        >
          Photography &amp; Films
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 1 }}
          className="text-lg md:text-2xl text-white/90 font-light mb-12 tracking-wider"
        >
          Capturing Memories That Last Forever
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button
            onClick={handleWhatsAppClick}
            className="px-10 py-4 bg-[#C9A227] text-black font-medium text-sm uppercase tracking-widest hover:bg-[#D4AE3B] transition-colors duration-300"
          >
            Book Now
          </button>
          <a
            href="#portfolio"
            className="px-10 py-4 border border-white/30 text-white font-medium text-sm uppercase tracking-widest hover:border-[#C9A227] hover:text-[#C9A227] transition-colors duration-300"
          >
            View Portfolio
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={32} className="text-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
