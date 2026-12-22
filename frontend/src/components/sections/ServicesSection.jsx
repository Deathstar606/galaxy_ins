import { motion } from 'framer-motion'
import {
  Camera,
  Check,
  Droplets,
  Flame,
  Usb,
} from 'lucide-react'
import moistureImg from '../../assets/service-moisture.jpg'
import thermalImg from '../../assets/service-thermal.jpg'
import droneImg from '../../assets/service-drone.jpg'
import usbImg from '../../assets/service-usb.jpg'
import SectionTransition from '../ui/SectionTransition'
import StaggeredHeading from '../ui/StaggeredHeading'

const SERVICES = [
  {
    id: 'moisture',
    index: '01',
    title: 'Moisture, Leak & Mold Risk Detection',
    toolLabel: 'Digital Moisture Meter',
    toolCode: 'PINLESS METER',
    icon: Droplets,
    accent: 'blue',
    image: moistureImg,
    imageAlt:
      'Hands-only close-up of a home inspector holding a digital pinless moisture meter against an interior wall corner',
    description:
      'Pinpoint active water damage, hidden seepage, and elevated mold risk across drywall, baseboards, and subfloors without leaving a mark.',
    points: [
      'Detects hidden water damage',
      'Identifies active leaks early',
      'Flags high mold-risk zones',
    ],
  },
  {
    id: 'thermal',
    index: '02',
    title: 'Infrared Thermal Imaging Diagnostics',
    toolLabel: 'Thermal Imaging Camera',
    toolCode: 'IR THERMAL',
    icon: Flame,
    accent: 'red',
    image: thermalImg,
    imageAlt:
      'Hands-only view of an infrared thermal imaging camera revealing a hidden cool moisture pocket inside a wall corner',
    description:
      'See past painted drywall and ceilings. High-sensitivity infrared imaging exposes temperature anomalies caused by concealed leaks and trapped moisture.',
    points: [
      'Reveals hidden behind-wall leaks',
      'Maps concealed moisture pockets',
      'Locates mold-prone cold spots',
    ],
  },
  {
    id: 'drone',
    index: '03',
    title: '8K Aerial Roof & Shingle Inspection',
    toolLabel: '8K Drone Camera',
    toolCode: '8K UHD DRONE',
    icon: Camera,
    accent: 'blue',
    image: droneImg,
    imageAlt:
      'Quadcopter inspection drone with 8K gimbal camera hovering above a residential asphalt shingle roof and brick chimney',
    description:
      'Our high-resolution 8K drone camera delivers crystal-clear real views of steep roofs, valleys, flashing, and shingles—safely and thoroughly.',
    points: [
      'Ultra-sharp 8K roof imagery',
      'Inspects shingles, ridges & flashing',
      'Safe access for steep rooflines',
    ],
  },
  {
    id: 'usb',
    index: '04',
    title: 'USB & Power Jack Port Testing',
    toolLabel: 'Power Jack Inspection Device',
    toolCode: 'USB DIAGNOSTICS',
    icon: Usb,
    accent: 'red',
    image: usbImg,
    imageAlt:
      'Macro photo of a digital USB power jack inspection tester plugged into a modern white wall outlet showing live voltage and current',
    description:
      'Every modern charging port counts. Using a dedicated power jack inspection device, we test built-in USB digital charging ports for reliable, safe output.',
    points: [
      'Tests USB digital charging ports',
      'Verifies voltage & current delivery',
      'Confirms safe receptacle function',
    ],
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: (i % 3) * 0.1,
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export default function ServicesSection() {
  return (
    <SectionTransition
      id="services"
      className="relative z-20 -mt-10 overflow-hidden rounded-t-[2.25rem] bg-[#F8FAFC] py-20 shadow-[0_-24px_60px_-24px_rgba(6,43,102,0.22)] sm:rounded-t-[3rem] sm:py-28 lg:py-32"
    >
      {/* Subtle architectural background accents */}
      <div
        aria-hidden="true"
        className="arch-grid-bg pointer-events-none absolute inset-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-32 h-96 w-96 rounded-full bg-[#1D4ED8]/[0.08] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-20 h-96 w-96 rounded-full bg-[#E31E24]/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="liquid-glass-pill mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-[#E31E24]" />
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#062B66] uppercase">
              Diagnostic Services
            </span>
          </motion.div>

          <StaggeredHeading
            text="Precision Tools. Zero Guesswork."
            accentWords={['Precision']}
            redAccentWords={['Zero']}
            accentClassName="text-[#1D4ED8]"
            className="justify-center font-display text-[clamp(2.2rem,4.6vw,3.75rem)] leading-[1.04] font-extrabold tracking-[-0.03em] text-[#062B66]"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-[#334155] sm:text-[17px]"
          >
            Every inspection pairs hands-on expertise with non-invasive diagnostic
            technology so you see the complete condition of your home before you
            commit.
          </motion.p>
        </div>

        {/* 3-Column Editorial Grid (md+) */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-16 lg:gap-7">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon
            const isRed = service.accent === 'red'

            return (
              <motion.article
                key={service.id}
                custom={idx}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.18 }}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="liquid-glass-strong group relative flex flex-col overflow-hidden rounded-[2rem] transition-shadow duration-300 hover:shadow-[0_28px_64px_-20px_rgba(6,43,102,0.22)]"
              >
                {/* Top specular accent hairline */}
                <div
                  aria-hidden="true"
                  className={`h-[3px] w-full ${
                    isRed
                      ? 'bg-gradient-to-r from-[#E31E24] via-[#FF6B6F] to-[#1D4ED8]'
                      : 'bg-gradient-to-r from-[#062B66] via-[#2563EB] to-[#60A5FA]'
                  }`}
                />

                {/* Photorealistic Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E2E8F0]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="eager"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#041D47]/55 via-[#041D47]/15 to-transparent"
                  />

                  {/* Index Tag */}
                  <div className="liquid-glass-dark absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-2xl font-mono text-[13px] font-semibold text-white">
                    {service.index}
                  </div>

                  {/* Tool Glass Pill */}
                  <div className="liquid-glass-pill absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full ${
                        isRed
                          ? 'bg-[#E31E24]/12 text-[#E31E24]'
                          : 'bg-[#1D4ED8]/12 text-[#1D4ED8]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#062B66] uppercase">
                      {service.toolCode}
                    </span>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col p-5 lg:p-6">
                  <p
                    className={`font-mono text-[10.5px] font-semibold tracking-[0.11em] uppercase ${
                      isRed ? 'text-[#E31E24]' : 'text-[#1D4ED8]'
                    }`}
                  >
                    Tool: {service.toolLabel}
                  </p>

                  <h3 className="mt-2 font-display text-[20px] leading-[1.18] font-bold tracking-[-0.02em] text-[#062B66] lg:text-[22px]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#334155] lg:text-[14.5px]">
                    {service.description}
                  </p>

                  {/* Micro-Checkmarks */}
                  <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-[#062B66]/10 pt-4">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-[13.5px] font-medium text-[#0B1B3B]"
                      >
                        <span
                          className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full ${
                            isRed
                              ? 'bg-[#E31E24]/10 text-[#E31E24]'
                              : 'bg-[#1D4ED8]/10 text-[#1D4ED8]'
                          }`}
                        >
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </SectionTransition>
  )
}
