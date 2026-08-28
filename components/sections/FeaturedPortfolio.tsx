"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Eye, Instagram } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const portfolioItems = [
  { src: "/images/1.webp", alt: "Portfolio photo 1" },
  { src: "/images/2.webp", alt: "Portfolio photo 2" },
  { src: "/images/3.webp", alt: "Portfolio photo 3" },
  { src: "/images/4.webp", alt: "Portfolio photo 4" },
  { src: "/images/5.webp", alt: "Portfolio photo 5" },
  { src: "/images/6.webp", alt: "Portfolio photo 6" },
  { src: "/images/7.webp", alt: "Portfolio photo 7" },
  { src: "/images/8.webp", alt: "Portfolio photo 8" },
  { src: "/images/9.webp", alt: "Portfolio photo 9" },
];

export function FeaturedPortfolio() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const slides = portfolioItems.map((item) => ({ src: item.src, alt: item.alt }));

  return (
    <section className="section-padding bg-[#0B0B0B]" id="portfolio">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold gold-text mb-4">
            Featured Portfolio
          </h2>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">
            A glimpse into our finest work, showcasing the art of wedding
            photography
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4"
        >
          {portfolioItems.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.06, 0.5), duration: 0.5 }}
              className="relative group cursor-pointer overflow-hidden break-inside-avoid"
              onClick={() => {
                setLightboxIndex(index);
                setLightboxOpen(true);
              }}
            >
              {/* aspect-[3/4] preserves portrait framing instead of
                  cropping into a short fixed-height box */}
              <div className="relative w-full aspect-[3/4]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-500 flex items-center justify-center">
                <Eye
                  size={28}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <a
            href="https://www.instagram.com/daniyals_gallery/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-4 border border-[#C9A227] text-[#C9A227] font-medium text-sm uppercase tracking-widest hover:bg-[#C9A227] hover:text-black transition-all duration-300"
          >
            <Instagram size={18} />
            View Full Portfolio on Instagram
          </a>
        </motion.div>
      </div>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={lightboxIndex}
        slides={slides}
      />
    </section>
  );
}