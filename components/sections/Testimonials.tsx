"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed & Sara",
    review:
      "Daniyal exceeded all our expectations! The photos are absolutely stunning, and the video made us relive our wedding day all over again. Highly recommended!",
    rating: 5,
  },
  {
    name: "Usman & Ayesha",
    review:
      "Professional, creative, and incredibly talented. Daniyal captured every emotion perfectly. The drone shots were breathtaking!",
    rating: 5,
  },
  {
    name: "Bilal & Fatima",
    review:
      "The best investment we made for our wedding. The album quality is premium, and the candid moments he captured are priceless.",
    rating: 5,
  },
  {
    name: "Hassan & Zara",
    review:
      "From Mehndi to Walima, every event was covered beautifully. The team was punctual, professional, and a joy to work with.",
    rating: 5,
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="section-padding bg-[#151515]" id="testimonials">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold gold-text mb-4">
            Testimonials
          </h2>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">
            What our happy couples say about us
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-[#0B0B0B] p-10 md:p-12 text-center border border-[rgba(255,255,255,.08)]"
            >
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="text-[#C9A227] fill-current"
                  />
                ))}
              </div>
              <p className="text-[#A0A0A0] text-lg leading-relaxed mb-6 italic">
                "{testimonials[currentIndex].review}"
              </p>
              <p className="font-serif text-xl font-semibold gold-text">
                {testimonials[currentIndex].name}
              </p>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 border border-[rgba(255,255,255,.08)] bg-[#151515] flex items-center justify-center hover:border-[#C9A227] transition-colors duration-300"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} className="text-white" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 border border-[rgba(255,255,255,.08)] bg-[#151515] flex items-center justify-center hover:border-[#C9A227] transition-colors duration-300"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} className="text-white" />
          </button>
        </div>
      </div>
    </section>
  );
}