// components/HeaderNavigation.jsx
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { setLocale } from "../store/languageSlice";
import { useRouter } from "next/navigation";
import { useTranslation } from "../utils/useTranslation";

export default function HeaderNavigation({ services = [] }) {
  const [open, setOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const menuRef = useRef(null);
  const { t, locale } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();

  // Apply RTL/LTR on the root element
  useEffect(() => {
    const html = document.documentElement;
    html.dir = locale === "ar" ? "rtl" : "ltr";
    html.lang = locale;
  }, [locale]);

  // Close dropdown on outside click / ESC
  useEffect(() => {
    const onClick = (e) => {
      if (open && menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onSearchSubmit = (e) => {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get("q")?.toString().trim();
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-6">
        <Link href="/" className="font-bold text-xl text-white tracking-wide">Logo</Link>

        <nav className="hidden md:flex gap-8 items-center text-white font-medium">
          <Link href="/" className="hover:text-white/80 transition">
            {t('nav.home')}
          </Link>
          <Link href="/about" className="hover:text-white/80 transition">
            {t('nav.about')}
          </Link>

          <div className="relative" ref={menuRef}>
            <button
              aria-haspopup="menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="hover:text-white/80 transition"
            >
              {t('nav.services')}
            </button>

            {open && (
              <div
                role="menu"
                className="absolute left-0 mt-4 bg-brown-800/95 backdrop-blur-sm text-white p-8 shadow-2xl z-50 w-screen max-w-4xl rounded-lg border border-brown-600"
                style={{ transform: 'translateX(-20%)' }}
              >
                <div className="grid grid-cols-4 gap-6">
                  {/* Legal Services Column */}
                  <div>
                    <h3 className="text-brown-200 font-semibold mb-4 text-sm uppercase tracking-wide">Legal Services</h3>
                    <ul className="space-y-2">
                      <li><Link href="/services/legal-consultation" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Legal Consultation Services</Link></li>
                      <li><Link href="/services/foreign-investment" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Foreign Investment Services</Link></li>
                      <li><Link href="/services/contracts" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Contracts</Link></li>
                      <li><Link href="/services/notarization" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Notarization</Link></li>
                      <li><Link href="/services/insurance" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Insurance</Link></li>
                    </ul>
                  </div>

                  {/* Business Services Column */}
                  <div>
                    <h3 className="text-brown-200 font-semibold mb-4 text-sm uppercase tracking-wide">Business Services</h3>
                    <ul className="space-y-2">
                      <li><Link href="/services/defense-cases" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Defense in All Cases</Link></li>
                      <li><Link href="/services/banks-financial" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Banks and Financial Institutions</Link></li>
                      <li><Link href="/services/corporate-governance" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Corporate Governance Services</Link></li>
                      <li><Link href="/services/companies-liquidation" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Companies Liquidation</Link></li>
                      <li><Link href="/services/internal-regulations" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Internal Regulations for Companies</Link></li>
                    </ul>
                  </div>

                  {/* Corporate Services Column */}
                  <div>
                    <h3 className="text-brown-200 font-semibold mb-4 text-sm uppercase tracking-wide">Corporate Services</h3>
                    <ul className="space-y-2">
                      <li><Link href="/services/companies-institutions" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Services for Companies and Institutions</Link></li>
                      <li><Link href="/services/arbitration" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Arbitration</Link></li>
                      <li><Link href="/services/intellectual-property" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Intellectual Property</Link></li>
                      <li><Link href="/services/corporate-restructuring" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Corporate Restructuring and Reorganization</Link></li>
                    </ul>
                  </div>

                  {/* Specialized Services Column */}
                  <div>
                    <h3 className="text-brown-200 font-semibold mb-4 text-sm uppercase tracking-wide">Specialized Services</h3>
                    <ul className="space-y-2">
                      <li><Link href="/services/national-foreign-companies" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Establishing National and Foreign Companies</Link></li>
                      <li><Link href="/services/commercial-agencies" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Commercial Agencies</Link></li>
                      <li><Link href="/services/vision-2030" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Supporting Vision 2030</Link></li>
                      <li><Link href="/services/estates" className="text-white hover:text-brown-200 transition text-sm" onClick={() => setOpen(false)}>Estates</Link></li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link href="/blog" className="hover:text-white/80 transition">
            {t('nav.blog')}
          </Link>
          <Link href="/team" className="hover:text-white/80 transition">
            {t('nav.ourTeam')}
          </Link>
          <Link href="/contact" className="hover:text-white/80 transition">
            {t('nav.contact')}
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowSearch((v) => !v)}
            aria-label="Open search"
            className="text-white hover:text-white/80 transition"
          >
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </button>

          {/* Language Switcher */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => dispatch(setLocale('en'))}
              className={`px-3 py-1 rounded transition ${
                locale === 'en'
                  ? 'bg-white/20 text-white'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => dispatch(setLocale('ar'))}
              className={`px-3 py-1 rounded transition ${
                locale === 'ar'
                  ? 'bg-white/20 text-white'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              عربي
            </button>
          </div>

          <button className="bg-white/10 border border-white/20 text-white px-6 py-2 rounded-full hover:bg-white/20 transition font-medium">
            {t('nav.bookAppointment')}
          </button>

          <button className="md:hidden text-white text-2xl" aria-label="Open menu">☰</button>
        </div>
      </div>

      {showSearch && (
        <div className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-white/20">
          <div className="max-w-7xl mx-auto px-8 py-4">
            <form onSubmit={onSearchSubmit}>
              <input
                name="q"
                placeholder={t('nav.search')}
                className="w-full p-3 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-brown-500"
                autoFocus
              />
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
