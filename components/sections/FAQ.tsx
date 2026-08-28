"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How do I book your services?",
    answer:
      "You can book our services by contacting us via WhatsApp or phone call. We'll discuss your requirements, check availability, and confirm the booking with an advance payment.",
  },
  {
    question: "How much advance payment is required?",
    answer:
      "We require 50% advance payment to confirm your booking. The remaining 50% is due on the event day or before delivery of the final product.",
  },
  {
    question: "How long does it take to receive the edited photos?",
    answer:
      "Edited photos are delivered within 2-3 weeks after the event. Wedding films and videos take 4-6 weeks depending on the package selected.",
  },
  {
    question: "Do you provide raw photos?",
    answer:
      "We provide all edited high-resolution photos. Raw photos are available upon special request and may incur additional charges.",
  },
  {
    question: "What album options are available?",
    answer:
      "We offer digital albums, premium printed albums (30 pages), and luxury albums (50 pages) with leather binding. Custom options are also available upon request.",
  },
  {
    question: "Do you travel for destination weddings?",
    answer:
      "Yes, we cover destination weddings across Pakistan and internationally. Travel and accommodation costs are additional and discussed during booking.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-padding bg-[#0B0B0B]" id="faq">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold gold-text mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">
            Everything you need to know about our services
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-[rgba(255,255,255,.08)]"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-[#151515] transition-colors duration-300"
                aria-expanded={openIndex === index}
              >
                <span className="font-serif text-lg font-semibold text-white pr-8">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <Minus size={20} className="text-[#C9A227] flex-shrink-0" />
                ) : (
                  <Plus size={20} className="text-[#C9A227] flex-shrink-0" />
                )}
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-[#A0A0A0] text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}