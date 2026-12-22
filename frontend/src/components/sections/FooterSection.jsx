import { motion } from 'framer-motion'
import { FileCheck2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import galaxyLogo from '../../assets/galaxy-logo.png'
import MagicBookButton from '../ui/MagicBookButton'

const QUICK_LINKS = [
  { label: 'Services', id: 'services' },
  { label: 'About Us', id: 'about' },
  { label: 'Reviews', id: 'reviews' },
]

const DIAGNOSTIC_LIST = [
  'Moisture, Leak & Mold Detection',
  'Infrared Thermal Imaging',
  '8K Aerial Drone Roof View',
  'USB & Power Jack Testing',
]

export default function FooterSection() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="relative w-full overflow-hidden bg-gradient-to-b from-[#EEF4FB] to-[#E2ECF9]">
      {/* Full-Width Top Specular Hairline */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#062B66] via-[#2563EB] to-[#E31E24]"
      />

      {/* Full-Width Edge-to-Edge Liquid Glass Pre-Footer CTA Band */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="liquid-glass-strong relative w-full rounded-none border-x-0 border-t-0"
      >
        <div className="flex w-full flex-col items-start justify-between gap-7 px-5 py-10 sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:px-16 xl:px-20">
          <div className="max-w-2xl">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#062B66]/8 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#062B66] uppercase">
                <ShieldCheck className="h-3.5 w-3.5 text-[#1D4ED8]" />
                Fully Insured
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E31E24]/8 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#E31E24] uppercase">
                <FileCheck2 className="h-3.5 w-3.5" />
                Same-Day Report
              </span>
            </div>

            <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.65rem)] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#062B66]">
              Ready for complete clarity before you close?
            </h2>
            <p className="mt-2.5 text-[15px] text-[#334155]">
              Proudly serving homeowners, buyers, and agents across the Greater
              Toronto Area.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <MagicBookButton size="lg" />
            <a
              href="tel:6476062540"
              className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold text-[#062B66] transition-colors hover:bg-white hover:text-[#1D4ED8]"
            >
              <Phone className="h-4 w-4 text-[#E31E24]" />
              <span>(647) 606-2540</span>
            </a>
          </div>
        </div>
      </motion.div>

      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-80 w-[960px] -translate-x-1/2 rounded-full bg-[#1D4ED8]/10 blur-3xl"
      />

      {/* Full-Width Main Footer Body */}
      <div className="relative w-full px-5 pt-14 pb-10 sm:px-10 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 gap-10 border-b border-[#062B66]/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <img
              src={galaxyLogo}
              alt="Galaxy Home Inspections"
              className="h-14 w-auto object-contain"
            />
            <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-[#334155]">
              Modern, non-invasive home inspections combining moisture meters,
              infrared thermal imaging, 8K drone roof views, and electrical port
              diagnostics.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#062B66] uppercase">
              Navigate
            </h3>
            <ul className="mt-4 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="cursor-pointer text-[14.5px] font-medium text-[#334155] transition-colors hover:text-[#1D4ED8]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#062B66] uppercase">
              Diagnostics
            </h3>
            <ul className="mt-4 space-y-3">
              {DIAGNOSTIC_LIST.map((item) => (
                <li
                  key={item}
                  className="text-[14.5px] font-medium text-[#334155]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#062B66] uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3.5 text-[14.5px] font-medium text-[#0B1B3B]">
              <li>
                <a
                  href="tel:6476062540"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#1D4ED8]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#E31E24]" />
                  <span>(647) 606-2540</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@galaxyhomeinspections.demo"
                  className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-[#1D4ED8]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
                  <span>info@galaxyhomeinspections.demo</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[#334155]">
                <MapPin className="h-4 w-4 shrink-0 text-[#062B66]" />
                <span>Greater Toronto Area (GTA), ON</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Full-Width Copyright Strip */}
        <div className="mt-7 flex flex-col items-center justify-between gap-3 text-center text-[13px] text-[#475569] sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} Galaxy Home Inspections. All rights
            reserved.
          </p>
          <p className="font-mono text-[10.5px] tracking-[0.06em] text-[#062B66]/70 uppercase sm:text-[11px] sm:tracking-[0.08em]">
            Greater Toronto Area · Fully Insured ·{' '}
            <span className="whitespace-nowrap">Same-Day Reports</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
