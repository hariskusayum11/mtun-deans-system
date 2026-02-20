"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  Building2,
  GraduationCap,
  Factory,
  FlaskConical,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

interface UniversityData {
  id: string;
  name: string;
  shortDescription: string;
  imageUrl: string;
  logoUrl: string;
  icon: React.ElementType;
  badgeClass: string;
  accentRing: string;
  href: string;
}

const universities: UniversityData[] = [
  {
    id: "unimap",
    name: "UniMAP",
    shortDescription: "Leading in Engineering Technology and Electronics.",
    imageUrl: "/images/unimap-campus.jpg",
    logoUrl: "/images/logos/unimap.webp",
    icon: GraduationCap,
    badgeClass: "bg-blue-500/20 border-white/20",
    accentRing: "ring-blue-200",
    href: "https://www.unimap.edu.my/index.php/ms/",
  },
  {
    id: "utem",
    name: "UTeM",
    shortDescription: "Pioneering in Advanced Manufacturing and Computing.",
    imageUrl: "/images/utem-campus.webp",
    logoUrl: "/images/logos/utem.webp",
    icon: Factory,
    badgeClass: "bg-indigo-500/20 border-white/20",
    accentRing: "ring-indigo-200",
    href: "https://www.utem.edu.my/en/",
  },
  {
    id: "umpsa",
    name: "UMPSA",
    shortDescription: "Excellence in Chemical and Civil Engineering.",
    imageUrl: "/images/ump-campus.jpg",
    logoUrl: "/images/logos/umpsa.webp",
    icon: FlaskConical,
    badgeClass: "bg-cyan-500/20 border-white/20",
    accentRing: "ring-cyan-200",
    href: "https://www.umpsa.edu.my/en",
  },
  {
    id: "uthm",
    name: "UTHM",
    shortDescription: "Specialized in Sustainable Technology and Transport.",
    imageUrl: "/images/uthm-campus.jpg",
    logoUrl: "/images/logos/uthm.webp",
    icon: Building2,
    badgeClass: "bg-sky-500/20 border-white/20",
    accentRing: "ring-sky-200",
    href: "https://www.uthm.edu.my/en/",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: custom, ease: "easeOut" },
  }),
};

// ✅ ฟุ้งแบบ Research แต่ “ไม่กั้น” ด้วยแผ่นขาวทึบ
function SectionOrbs() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="absolute -top-44 -left-32 h-[720px] w-[720px] rounded-full bg-blue-300/35 blur-[140px]" />
      <div className="absolute -bottom-56 -right-32 h-[720px] w-[720px] rounded-full bg-indigo-300/30 blur-[150px]" />
      <div className="absolute top-1/3 -right-24 h-[560px] w-[560px] rounded-full bg-cyan-300/22 blur-[170px]" />
      <div className="absolute bottom-10 left-1/4 h-[520px] w-[520px] rounded-full bg-purple-300/18 blur-[180px]" />

      {/* light film (โปร่งๆ) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.35),transparent_62%)]" />
    </div>
  );
}

const UniversityShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeUniversity = universities[activeIndex];

  const [paused, setPaused] = useState(false);
  const interactedRef = useRef(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      if (interactedRef.current) return;
      setActiveIndex((i) => (i + 1) % universities.length);
    }, 5200);
    return () => clearInterval(t);
  }, [paused]);

  const setActiveSafe = (index: number) => {
    interactedRef.current = true;
    setActiveIndex(index);
  };

  const list = useMemo(() => universities, []);

  return (
    // ✅ ไม่ใส่ bg-white / ไม่ใส่กรอบบนล่าง
    // ✅ ลดช่องว่างบน–ล่าง ให้ไม่โล่ง
    <section className="relative py-10 lg:py-12 overflow-hidden bg-transparent">
      <SectionOrbs />

      {/* ✅ glass แบบ “บางๆ” เพื่อให้อ่านง่าย แต่ไม่ทำเป็นกรอบขาว */}
      <div
        className="absolute inset-0 bg-white/20 backdrop-blur-[6px]"
        aria-hidden="true"
      />

      <div className="container relative mx-auto px-4 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT */}
          <div
            className="lg:col-span-5"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              className="mb-7"
            >
              <motion.span
                variants={fadeUp}
                custom={0}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/80 text-blue-700 text-xs font-bold tracking-wider mb-3 border border-white/60"
              >
                THE ECOSYSTEM
              </motion.span>

              <motion.h2
                variants={fadeUp}
                custom={0.08}
                className="text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight"
              >
                The Power of Four
              </motion.h2>

              <motion.p
                variants={fadeUp}
                custom={0.16}
                className="text-slate-600 mt-3 text-base lg:text-lg max-w-xl"
              >
                A national alliance advancing research excellence and industry impact
                through Malaysia’s four technical universities.
              </motion.p>
            </motion.div>

            {/* List */}
            <div className="flex flex-col gap-3">
              {list.map((uni, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.button
                    key={uni.id}
                    type="button"
                    onMouseEnter={() => setActiveSafe(idx)}
                    onFocus={() => setActiveSafe(idx)}
                    onClick={() => setActiveSafe(idx)}
                    aria-selected={isActive}
                    className={[
                      "group w-full text-left relative p-4 rounded-2xl transition-all duration-300 border outline-none",
                      isActive
                        ? "bg-white/85 border-slate-200 shadow-lg shadow-blue-100/40 translate-x-1"
                        : "bg-white/55 border-transparent hover:bg-white/80 hover:border-slate-200",
                      "focus-visible:ring-2 focus-visible:ring-blue-300",
                    ].join(" ")}
                  >
                    <div
                      className={[
                        "absolute left-0 top-1/2 -translate-y-1/2 h-10 w-1 rounded-full transition-opacity",
                        isActive ? "opacity-100 bg-blue-500" : "opacity-0",
                      ].join(" ")}
                    />

                    <div className="flex items-center gap-4">
                      <div
                        className={[
                          "relative h-12 w-12 flex-shrink-0 rounded-xl flex items-center justify-center p-2",
                          "bg-white border border-slate-100",
                          isActive ? "shadow-sm" : "opacity-90",
                        ].join(" ")}
                      >
                        <Image
                          src={uni.logoUrl}
                          alt={`${uni.name} Logo`}
                          width={40}
                          height={40}
                          className="object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={[
                              "text-base font-bold transition-colors",
                              isActive ? "text-slate-900" : "text-slate-700",
                            ].join(" ")}
                          >
                            {uni.name}
                          </span>
                          <span
                            className={[
                              "text-[11px] px-2 py-0.5 rounded-full border",
                              isActive
                                ? "border-slate-200 text-slate-600 bg-slate-50"
                                : "border-transparent text-slate-400 bg-transparent",
                              "transition-colors",
                            ].join(" ")}
                          >
                            Member
                          </span>
                        </div>

                        <p
                          className={[
                            "text-xs sm:text-sm line-clamp-1 transition-colors",
                            isActive ? "text-slate-600" : "text-slate-500",
                          ].join(" ")}
                        >
                          {uni.shortDescription}
                        </p>
                      </div>

                      <div
                        className={[
                          "transition-all duration-300",
                          isActive
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 -translate-x-2",
                        ].join(" ")}
                      >
                        <ArrowRight className="w-5 h-5 text-blue-500" />
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-5 text-xs text-slate-500">
              Tip: Select a university to preview its featured campus.
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-7">
            <div
              className={[
                "relative h-[420px] lg:h-[500px] rounded-[2rem] overflow-hidden",
                "shadow-2xl border border-slate-200/80 bg-slate-900",
                "ring-1",
                activeUniversity.accentRing,
              ].join(" ")}
            >
              <div className="pointer-events-none absolute inset-0 ring-1 ring-white/10 rounded-[2rem]" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeUniversity.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeUniversity.imageUrl}
                    alt={`${activeUniversity.name} featured campus`}
                    fill
                    className="object-cover"
                    priority={activeUniversity.id === universities[0].id}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_45%)]" />

                  <div className="absolute bottom-0 left-0 p-6 sm:p-8 text-white w-full">
                    <motion.div
                      initial={{ y: 16, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.05, duration: 0.4 }}
                      className="max-w-2xl"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div
                          className={[
                            "inline-flex items-center gap-2 px-3 py-1 rounded-full",
                            "backdrop-blur-md text-xs font-bold border text-white",
                            activeUniversity.badgeClass,
                          ].join(" ")}
                        >
                          <activeUniversity.icon className="w-3.5 h-3.5" />
                          <span>FEATURED CAMPUS</span>
                        </div>

                        <a
                          href={activeUniversity.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs sm:text-sm text-white/90 hover:text-white transition-colors"
                        >
                          Visit website <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>

                      <h3 className="mt-4 text-2xl lg:text-3xl font-extrabold tracking-tight">
                        {activeUniversity.name}
                      </h3>

                      <p className="mt-2 text-white/80 text-sm lg:text-base leading-relaxed max-w-xl">
                        {activeUniversity.shortDescription}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="absolute top-6 right-6 hidden sm:flex">
                <div className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs backdrop-blur-md">
                  MTUN Member University
                </div>
              </div>
            </div>

            <div className="mt-3 text-xs text-slate-500">
              Images shown are representative campus visuals for institutional showcase.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UniversityShowcase;
