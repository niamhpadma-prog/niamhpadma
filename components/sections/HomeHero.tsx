"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";

export interface HeroAnnouncement {
  label: string;
  text: string;
  cta: string;
  href: string;
}

export function HomeHero({ announcement }: { announcement?: HeroAnnouncement } = {}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section
      ref={ref}
      className="relative min-h-[90vh] md:min-h-screen overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/home-hero.jpg"
          alt="Group shavasana in a candlelit studio"
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
      </div>

      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-espresso/30" />

      {/* Content */}
      <motion.div
        style={{ opacity, y }}
        className="relative z-10 flex flex-col items-center justify-center min-h-[90vh] md:min-h-screen text-center px-6"
      >
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.1] mb-6 text-cream"
        >
          Come Home to Yourself
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-sans text-lg md:text-xl max-w-2xl mx-auto mb-10 text-cream/80"
        >
          Yoga, breathwork & somatic wellness in Lisbon and Online. International Retreats
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Button href="/work-with-me" variant="primary" size="lg">
            Explore Services
          </Button>
          <Button href="/questionnaires/coaching" variant="secondary" size="lg">
            Book a Session
          </Button>
        </motion.div>
      </motion.div>

      {/* Announcement banner (e.g. a new retreat). Replaces the scroll indicator. */}
      {announcement && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute bottom-5 md:bottom-28 inset-x-4 z-10 flex justify-center"
        >
          <Link
            href={announcement.href}
            className="group flex flex-col sm:flex-row items-center gap-2 sm:gap-4 max-w-4xl rounded-3xl sm:rounded-full bg-cream/95 backdrop-blur px-5 py-3 sm:pl-3 sm:pr-6 sm:py-3 text-espresso shadow-lg hover:bg-cream transition-colors text-center sm:text-left"
          >
            <span className="font-sans text-[11px] uppercase tracking-widest bg-sage text-cream rounded-full px-3 py-1 flex-none">
              {announcement.label}
            </span>
            <span className="font-sans text-sm md:text-base lg:whitespace-nowrap">{announcement.text}</span>
            <span className="font-sans text-sm md:text-base font-medium underline underline-offset-4 group-hover:text-terracotta flex-none">
              {announcement.cta} &rarr;
            </span>
          </Link>
        </motion.div>
      )}

      {/* Scroll indicator */}
      {!announcement && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border-2 border-cream/40 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-cream/60" />
        </motion.div>
      </motion.div>
      )}
    </section>
  );
}
