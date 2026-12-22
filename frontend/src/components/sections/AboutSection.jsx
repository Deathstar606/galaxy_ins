import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  CheckCircle2,
  Clock,
  FileCheck2,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import SectionTransition from '../ui/SectionTransition'
import StaggeredHeading from '../ui/StaggeredHeading'

const TRUST_METRICS = [
  { value: '300+', label: 'Components Evaluated' },
  { value: '100%', label: 'Non-Invasive Tech' },
  { value: 'Same Day', label: 'Report Delivery' },
]

export default function AboutSection() {
  const parallaxRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ['start end', 'end start'],
  })

  const cardShiftTop = useTransform(scrollYProgress, [0, 1], [24, -22])
  const cardShiftBottom = useTransform(scrollYProgress, [0, 1], [-18, 22])

  return (
    <SectionTransition
      id="about"
      className="relative overflow-hidden bg-[#EEF4FB] py-20 sm:py-28 lg:py-32"
    >
      {/* Decorative liquid light orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[12%] h-[420px] w-[420px] rounded-full bg-white/80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-6%] h-[380px] w-[380px] rounded-full bg-[#1D4ED8]/10 blur-3xl"
      />

      <div
        ref={parallaxRef}
        className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5 }}
              className="liquid-glass-pill mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
            >
              <MapPin className="h-3.5 w-3.5 text-[#E31E24]" />
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#062B66] uppercase">
                About Galaxy Home Inspections
              </span>
            </motion.div>

            <StaggeredHeading
              text="Built on Clarity. Backed by Protection."
              accentWords={['Clarity.']}
              redAccentWords={['Protection.']}
              accentClassName="text-[#1D4ED8]"
              className="font-display text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.04] font-extrabold tracking-[-0.03em] text-[#062B66]"
            />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 text-[16px] leading-relaxed text-[#334155] sm:text-[17px]"
            >
              Buying or maintaining a home in the Greater Toronto Area is one of
              your biggest investments. We replace guesswork with calm,
              methodical diagnostics—walking you through every finding in plain
              language so you can move forward with total confidence.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-7 space-y-3"
            >
              {[
                'Unbiased, thorough evaluations for buyers, sellers & homeowners',
                'Clear visual documentation using thermal, moisture & 8K drone imaging',
                'Dedicated coverage serving Toronto, Mississauga, Oakville, Markham & Vaughan',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] font-medium text-[#0B1B3B]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>

            {/* Metric Pill Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.32 }}
              className="liquid-glass mt-9 grid grid-cols-3 divide-x divide-[#062B66]/10 rounded-3xl p-4 sm:p-5"
            >
              {TRUST_METRICS.map((metric) => (
                <div key={metric.label} className="px-2 text-center sm:px-4">
                  <p className="font-display text-[20px] font-extrabold tracking-[-0.02em] text-[#062B66] sm:text-[26px]">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#475569] sm:text-[12px]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Elevated Liquid Glass Highlight Stack */}
          <div className="relative flex flex-col gap-6 lg:col-span-6">
            {/* Highlight 1: Fully Insured */}
            <motion.div
              style={{ y: cardShiftTop }}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="liquid-glass-strong relative overflow-hidden rounded-[2rem] p-7 sm:p-9 will-change-transform"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b from-[#062B66] via-[#1D4ED8] to-[#2563EB]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-32 w-32 rounded-full bg-[#1D4ED8]/10 blur-2xl"
              />
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#062B66] to-[#1D4ED8] text-white shadow-[0_12px_28px_-8px_rgba(6,43,102,0.45)]">
                  <ShieldCheck className="h-7 w-7" />
                </div>
                <div>
                  <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#1D4ED8]/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#1D4ED8] uppercase">
                    <Sparkles className="h-3 w-3" />
                    Verified Protection
                  </div>
                  <h3 className="font-display text-[26px] font-extrabold tracking-[-0.02em] text-[#062B66]">
                    Fully Insured
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#334155]">
                    Every Galaxy inspection is backed by comprehensive general
                    liability and Errors &amp; Omissions (E&amp;O) insurance—giving
                    buyers, homeowners, and real estate agents complete peace of
                    mind from driveway to roofline.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Highlight 2: Same-Day Report */}
            <motion.div
              style={{ y: cardShiftBottom }}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="liquid-glass-strong relative overflow-hidden rounded-[2rem] p-7 sm:ml-6 sm:p-9 will-change-transform"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b from-[#E31E24] via-[#FF474D] to-[#B91C1C]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -bottom-4 h-32 w-32 rounded-full bg-[#E31E24]/10 blur-2xl"
              />
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E31E24] to-[#B91C1C] text-white shadow-[0_12px_28px_-8px_rgba(227,30,36,0.45)]">
                  <FileCheck2 className="h-7 w-7" />
                </div>
                <div>
                  <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#E31E24]/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#E31E24] uppercase">
                    <Clock className="h-3 w-3" />
                    Fast Turnaround
                  </div>
                  <h3 className="font-display text-[26px] font-extrabold tracking-[-0.02em] text-[#062B66]">
                    Same-Day Report
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#334155]">
                    No waiting days while deadlines tick down. Receive an
                    easy-to-read digital report packed with HD photos, thermal
                    scans, 8K drone imagery, and clear priority recommendations
                    the very same day.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionTransition>
  )
}
