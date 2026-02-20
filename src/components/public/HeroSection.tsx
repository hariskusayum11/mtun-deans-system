"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  // No props needed for now, as the "Explore" button will link to a different page or be static.
}

const fadeIn: HTMLMotionProps<"div"> = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function HeroSection() {
  const t = useTranslations("Home");

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Video Background - Optimized with preload and poster */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          preload="metadata"
          poster="/images/hero-poster.jpg"
          className="object-cover w-full h-full"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        {/* Official MTUN Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/60 to-slate-900/70" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl space-y-8 text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" aria-hidden="true" />
              {t("hero.badge")}
            </div>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight whitespace-pre-line drop-shadow-lg"
          >
            {t("hero.title")}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-blue-50/80 font-medium max-w-2xl leading-relaxed"
          >
            {t("hero.description")}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <Button 
              size="lg" 
              className="h-14 px-8 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xl shadow-blue-900/20 transition-all hover:scale-105"
            >
              {t("hero.ctaExplore")}
            </Button>
            <Button asChild variant="outline" size="lg" className="h-14 px-8 rounded-xl border-white/30 bg-white/10 backdrop-blur-md text-white font-bold hover:bg-white hover:text-blue-900 transition-all hover:scale-105">
              <Link href="/about">{t("hero.ctaAbout")}</Link>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-6 h-10 rounded-full border-2 border-current flex justify-center p-1">
          <div className="w-1 h-2 bg-current rounded-full" aria-hidden="true" />
        </div>
      </motion.div>
    </section>
  );
}
