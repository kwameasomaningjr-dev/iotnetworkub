import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUpRight, Send } from 'lucide-react';
import { BRAND_ASSETS } from '../data/assets';
import { SITE_INFO } from '../data/siteData';
import OptimizedImage from './OptimizedImage';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-800 bg-slate-950 text-slate-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 opacity-[0.07] lg:block"
      >
        <OptimizedImage
          asset={BRAND_ASSETS.worldMapDots}
          className="h-auto w-[620px] select-none object-contain"
        />
      </div>

      <div className="container-shell relative py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block rounded-md">
              <OptimizedImage
                asset={BRAND_ASSETS.logoWhite}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              An impact-driven African emerging technology community exploring IoT, AI,
              Robotics, 5G, Blockchain, and VR/AR to empower young Africans from Accra
              to the continent.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0369A1]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Email Office
              </a>
              <a
                href={SITE_INFO.socials.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                Telegram
              </a>
              <Link
                to="/partners"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
              >
                Partner With Us
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Initiatives', to: '/initiatives' },
                { label: 'Events', to: '/events' },
                { label: 'Partners', to: '/partners' },
                { label: 'Join Hub', to: '/join' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 transition-colors hover:text-sky-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Initiatives */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              Flagship Programs
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/initiatives#stemaide"
                  className="text-slate-300 transition-colors hover:text-sky-400"
                >
                  STEMAIDE Hardware Labs
                </Link>
              </li>
              <li>
                <Link
                  to="/initiatives#iot-meetup"
                  className="text-slate-300 transition-colors hover:text-sky-400"
                >
                  Monthly IoT Meetup Series
                </Link>
              </li>
              <li>
                <Link
                  to="/initiatives#iot-4-her"
                  className="text-slate-300 transition-colors hover:text-sky-400"
                >
                  IoT 4 Her Initiative
                </Link>
              </li>
              <li>
                <Link
                  to="/initiatives#experience-ai"
                  className="text-slate-300 transition-colors hover:text-sky-400"
                >
                  Experience AI Workshops
                </Link>
              </li>
              <li>
                <a
                  href={SITE_INFO.socials.stemaide}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sky-400 transition-colors hover:text-sky-300"
                >
                  stemaide.com
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Secretariat */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              Accra Secretariat
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>
                  {SITE_INFO.location}
                  <br />
                  <span className="font-mono text-xs text-slate-500">
                    GhanaPostGPS: {SITE_INFO.digitalAddress}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <a
                  href={`tel:${SITE_INFO.phone.replace(/\s+/g, '')}`}
                  className="font-mono text-slate-300 hover:text-sky-400"
                >
                  {SITE_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="text-slate-300 hover:text-sky-400"
                >
                  {SITE_INFO.email}
                </a>
              </li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-mono text-slate-400">
              <a
                href={SITE_INFO.socials.twitter}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                X/Twitter
              </a>
              <a
                href={SITE_INFO.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={SITE_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Instagram
              </a>
              <a
                href={SITE_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono">
            <span>Founded {SITE_INFO.foundedYear} · Accra, Ghana · @iotnetworkhub</span>
            <span className="hidden text-slate-700 sm:inline" aria-hidden="true">|</span>
            <a
              href="https://eadevgroup.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-sky-400"
            >
              <span>Built by</span>
              <span className="font-semibold text-slate-200">Elite Algorithm Dev Group</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
