import Image from "next/image";
import Link from "next/link";
import { BookOpen, GraduationCap, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import styles from "./LifeOfSamPage.module.css";
import { FOOTER_CONTENT } from "./lifeOfSamData";

export default function LifeOfSamFooter() {
  return (
    <footer className="relative bg-[#EAF5F8] text-[#1C2D43] pt-16 overflow-hidden">
      {/* Top Organic Wave Edge */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-7 sm:h-10 text-[#FFFFFF]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H1440V18C1280 42 1120 8 960 24C800 40 640 8 480 24C320 40 160 10 0 26V0Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Subtle Decorative Rainbow Line-Art on Right (strictly 8-colour palette) */}
      <svg
        viewBox="0 0 90 60"
        fill="none"
        className="pointer-events-none hidden lg:block absolute right-8 top-24 w-20 h-14 text-[#95D3E8]"
        aria-hidden="true"
      >
        <path d="M10 48C10 26 28 10 50 10C72 10 82 26 82 48" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M18 48C18 31 32 18 50 18C68 18 74 31 74 48" stroke="#C3C431" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M26 48C26 36 37 26 50 26C63 26 66 36 66 48" stroke="#2EB0D7" strokeWidth="2.2" strokeLinecap="round" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-6 pb-10">
        {/* Top Row: Brand + 2 Rounded Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 items-stretch">
          {/* Left: Logo, Description & Circular Social Icons */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block focus-visible:outline-2 focus-visible:outline-[#C3C431] rounded-lg">
              <div className="relative w-[150px] h-[54px]">
                <Image
                  src="/img/logo.png"
                  alt={FOOTER_CONTENT.schoolName}
                  fill
                  sizes="150px"
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-sm text-[#1C2D43]/80 leading-relaxed max-w-xs">
              {FOOTER_CONTENT.description}
            </p>

            {/* 4 Circular Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.facebook.com/samuniversalschool/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#2EB0D7] text-[#FFFFFF] flex items-center justify-center shadow-[0_6px_14px_-4px_rgba(46,176,215,0.5)] hover:bg-[#20709C] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/sri_aurobindo_mira_universal/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#FFFFFF] text-[#1C2D43] border border-[#95D3E8] flex items-center justify-center hover:bg-[#20709C] hover:text-[#FFFFFF] hover:border-[#20709C] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/samuniversal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-[#FFFFFF] text-[#1C2D43] border border-[#95D3E8] flex items-center justify-center hover:bg-[#20709C] hover:text-[#FFFFFF] hover:border-[#20709C] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/school/sri-aurobindo-mira-universal-school-2/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-[#C3C431]/30 text-[#1C2D43] border border-[#C3C431] flex items-center justify-center hover:bg-[#57752E] hover:text-[#FFFFFF] hover:border-[#57752E] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M5.2 7.7a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.7 9h3v11h-3V9Zm4.8 0h2.9v1.5h.1A3.2 3.2 0 0 1 14.4 8c3.1 0 3.7 2 3.7 4.7V20h-3v-6.5c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V20h-3V9Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Card 1: Campus Contact Card */}
          <div className="lg:col-span-4 rounded-2xl border border-[#95D3E8] bg-[#FFFFFF]/70 p-5 sm:p-6 shadow-[0_12px_28px_-14px_rgba(28,45,67,0.12)] flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className={`${styles.headingFont} text-base font-bold text-[#1C2D43]`}>
                  {FOOTER_CONTENT.schoolName}
                </h3>
                <div className="w-10 h-0.5 bg-[#C3C431] mt-1.5 rounded-full" />
              </div>
              <span className="w-8 h-8 rounded-full bg-[#EAF5F8] border border-[#95D3E8] text-[#20709C] flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm text-[#1C2D43]/85">
              <a
                href={FOOTER_CONTENT.addressHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-[#20709C] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#20709C] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{FOOTER_CONTENT.address}</span>
              </a>
              <a href={FOOTER_CONTENT.phoneHref} className="flex items-center gap-2.5 hover:text-[#20709C] transition-colors">
                <Phone className="w-4 h-4 text-[#20709C] shrink-0" aria-hidden="true" />
                <span>{FOOTER_CONTENT.phone}</span>
              </a>
              <a href={FOOTER_CONTENT.emailHref} className="flex items-center gap-2.5 hover:text-[#20709C] transition-colors">
                <Mail className="w-4 h-4 text-[#20709C] shrink-0" aria-hidden="true" />
                <span>{FOOTER_CONTENT.email}</span>
              </a>
            </div>
          </div>

          {/* Card 2: Campus Highlights Card (preserving existing images & items) */}
          <div className="lg:col-span-4 rounded-2xl border border-[#95D3E8] bg-[#FFFFFF]/70 p-5 sm:p-6 shadow-[0_12px_28px_-14px_rgba(28,45,67,0.12)] flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className={`${styles.headingFont} text-base font-bold text-[#1C2D43]`}>
                  Campus Highlights
                </h3>
                <div className="w-10 h-0.5 bg-[#2EB0D7] mt-1.5 rounded-full" />
              </div>
              <span className="w-8 h-8 rounded-full bg-[#EAF5F8] border border-[#95D3E8] text-[#57752E] flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            <div className="space-y-3">
              {FOOTER_CONTENT.recentHighlights.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="flex items-center gap-3 group"
                >
                  <div className="relative w-14 h-12 rounded-xl overflow-hidden shrink-0 border border-[#95D3E8] bg-[#FFFFFF]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="56px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs sm:text-sm font-bold text-[#1C2D43] group-hover:text-[#20709C] transition-colors leading-snug">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-[#20709C] flex items-center gap-1">
                      <BookOpen className="w-3 h-3 text-[#57752E]" aria-hidden="true" />
                      <span>{item.meta}</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Dashed Horizontal Divider (matching reference) */}
        <div className="border-t border-dashed border-[#95D3E8] pt-8 pb-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* Column 1: Quick Links */}
            <div className="space-y-3.5">
              <div>
                <h3 className={`${styles.headingFont} text-sm sm:text-base font-bold text-[#1C2D43]`}>
                  Quick Links
                </h3>
                <div className="w-8 h-0.5 bg-[#20709C] mt-1 rounded-full" />
              </div>
              <ul className="space-y-2 text-sm text-[#1C2D43]/80">
                {FOOTER_CONTENT.quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-[#20709C] transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: School & Campus */}
            <div className="space-y-3.5">
              <div>
                <h3 className={`${styles.headingFont} text-sm sm:text-base font-bold text-[#1C2D43]`}>
                  School &amp; Campus
                </h3>
                <div className="w-8 h-0.5 bg-[#C3C431] mt-1 rounded-full" />
              </div>
              <ul className="space-y-2 text-sm text-[#1C2D43]/80">
                {FOOTER_CONTENT.campusLinks.slice(0, 4).map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-[#20709C] transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Student Life */}
            <div className="space-y-3.5">
              <div>
                <h3 className={`${styles.headingFont} text-sm sm:text-base font-bold text-[#1C2D43]`}>
                  Student Life
                </h3>
                <div className="w-8 h-0.5 bg-[#2EB0D7] mt-1 rounded-full" />
              </div>
              <ul className="space-y-2 text-sm text-[#1C2D43]/80">
                <li>
                  <a href="#highlights" className="hover:text-[#20709C] transition-colors">
                    SAM Pillars
                  </a>
                </li>
                <li>
                  <a href="#school-gallery" className="hover:text-[#20709C] transition-colors">
                    School Gallery
                  </a>
                </li>
                <li>
                  <Link href="/transport" className="hover:text-[#20709C] transition-colors">
                    Transport
                  </Link>
                </li>
                <li>
                  <Link href="/sports" className="hover:text-[#20709C] transition-colors">
                    Sports
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: School Info */}
            <div className="space-y-3.5">
              <div>
                <h3 className={`${styles.headingFont} text-sm sm:text-base font-bold text-[#1C2D43]`}>
                  School Info
                </h3>
                <div className="w-8 h-0.5 bg-[#57752E] mt-1 rounded-full" />
              </div>
              <ul className="space-y-2 text-sm text-[#1C2D43]/80">
                <li>
                  <Link href="/contact-us" className="hover:text-[#20709C] transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/garden#admissions" className="hover:text-[#20709C] transition-colors">
                    Admissions
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:universal@sriaurobindomira.org?subject=Privacy%20Policy"
                    className="hover:text-[#20709C] transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:universal@sriaurobindomira.org?subject=Terms%20of%20Use"
                    className="hover:text-[#20709C] transition-colors"
                  >
                    Terms of Use
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scalloped Sky-Blue Copyright Wave Strip */}
      <div className="relative pt-4">
        <svg
          viewBox="0 0 1440 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-5 sm:h-7 text-[#95D3E8]/55 block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 18C45 34 90 34 135 18C180 2 225 2 270 18C315 34 360 34 405 18C450 2 495 2 540 18C585 34 630 34 675 18C720 2 765 2 810 18C855 34 900 34 945 18C990 2 1035 2 1080 18C1125 34 1170 34 1215 18C1260 2 1305 2 1350 18C1395 34 1420 28 1440 18V36H0V18Z"
            fill="currentColor"
          />
        </svg>
        <div className="bg-[#95D3E8]/55 py-3.5 px-4 text-center text-xs font-semibold text-[#1C2D43]">
          © {new Date().getFullYear()} {FOOTER_CONTENT.schoolName}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
