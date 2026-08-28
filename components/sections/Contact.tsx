"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, Instagram, MapPin } from "lucide-react";

export function Contact() {
  const handleWhatsAppClick = () => {
    window.open(
      "https://wa.me/923155548493?text=Hello%20Daniyal,%0A%0AI%20would%20like%20to%20inquire%20about%20wedding%20photography.",
      "_blank"
    );
  };

  return (
    <section className="section-padding bg-[#151515]" id="contact">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold gold-text mb-4">
            Contact Us
          </h2>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">
            Let's discuss your wedding photography needs
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <a
                href="tel:03155548493"
                className="flex items-center gap-4 text-[#A0A0A0] hover:text-[#C9A227] transition-colors duration-300"
              >
                <div className="w-12 h-12 border border-[rgba(255,255,255,.08)] flex items-center justify-center flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-[#A0A0A0]">Phone</p>
                  <p className="text-white font-medium">0315-5548493</p>
                </div>
              </a>

              <a
                href="https://wa.me/923155548493"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-[#A0A0A0] hover:text-[#C9A227] transition-colors duration-300"
              >
                <div className="w-12 h-12 border border-[rgba(255,255,255,.08)] flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <p className="text-sm text-[#A0A0A0]">WhatsApp</p>
                  <p className="text-white font-medium">0315-5548493</p>
                </div>
              </a>

              <a
                href="https://www.instagram.com/daniyals_gallery"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-[#A0A0A0] hover:text-[#C9A227] transition-colors duration-300"
              >
                <div className="w-12 h-12 border border-[rgba(255,255,255,.08)] flex items-center justify-center flex-shrink-0">
                  <Instagram size={20} />
                </div>
                <div>
                  <p className="text-sm text-[#A0A0A0]">Instagram</p>
                  <p className="text-white font-medium">@daniyals_gallery</p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-[#A0A0A0]">
                <div>
                  <p className="text-sm text-[#A0A0A0]">Studio Address</p>
                  <p className="text-white font-medium">
                    Queen's Road, Queen's Garden near Queen's Church, Sukkur, Sindh, Pakistan
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={handleWhatsAppClick}
              className="w-full py-4 bg-[#C9A227] text-black font-medium text-sm uppercase tracking-wider hover:bg-[#D4AE3B] transition-colors duration-300"
            >
              Book via WhatsApp
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}