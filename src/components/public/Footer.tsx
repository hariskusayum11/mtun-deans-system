"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  GraduationCap,
  Mail,
  MapPin,
  ChevronRight
} from "lucide-react";

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="bg-slate-950 text-slate-400 pt-24 pb-16 border-t border-slate-800 relative z-20">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">

          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                MTUN Deans
              </span>
            </div>

            <p className="text-sm leading-relaxed max-w-sm text-slate-500">
              The Malaysian Technical University Network (MTUN) 
              digital ecosystem for research governance and academic collaboration.
            </p>

            <div className="text-xs text-slate-600">
              Official contact details will be updated soon.
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs">
              {t("quickLinks")}
            </h4>

            <ul className="space-y-4">
              {[
                { name: t("links.academicStaff"), href: "/staff" },
                { name: t("links.researchImpact"), href: "/research" },
                { name: t("links.industryPartners"), href: "/industry" },
                { name: t("links.facilities"), href: "/facilities" }
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-blue-400 transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight className="w-4 h-4 text-slate-700 group-hover:text-blue-400 transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholder */}
          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs">
              {t("contactUs")}
            </h4>

            <ul className="space-y-4">
              <li className="flex gap-4 items-start">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-1" />
                <span className="text-sm text-slate-500">
                  Malaysia <br />
                  (Full Secretariat address will be published soon)
                </span>
              </li>

              <li className="flex gap-4 items-center">
                <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                <span className="text-sm text-slate-500">
                  contact@mtun.my (coming soon)
                </span>
              </li>
            </ul>

            <div className="text-xs text-slate-600">
              For official matters, please contact respective member universities.
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest">
          <p>{t("copyright")}</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white transition-colors">
              {t("privacyPolicy")}
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              {t("termsOfService")}
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
