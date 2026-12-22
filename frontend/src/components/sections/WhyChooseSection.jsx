import { motion } from 'framer-motion'
import SectionTransition from '../ui/SectionTransition'
import StaggeredHeading from '../ui/StaggeredHeading'

const PAYMENT_METHODS = [
  'Visa',
  'Mastercard',
  'AMEX',
  'Interac e-Transfer',
  'Cash',
]

const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Certified & Detailed Inspections',
    body: 'Led by Shaikh Rahman, Certified Home Inspector serving the Greater Toronto Area. Every home gets a thorough, unhurried evaluation so you can inspect, protect, and buy with complete peace of mind.',
    accent: 'blue',
  },
  {
    index: '02',
    title: 'Thermal & Drone Imaging Included',
    body: 'Advanced infrared thermal imaging and high-resolution drone roof imaging are included with our inspections—revealing hidden leaks, moisture pockets, and roof issues without invasive testing.',
    accent: 'red',
  },
  {
    index: '03',
    title: 'Fully Insured & Same-Day Report',
    body: 'Your inspection is backed by full insurance coverage, and your clear, easy-to-read digital report is delivered the very same day so you can make confident decisions on time.',
    accent: 'blue',
  },
  {
    index: '04',
    title: 'Flexible Payment Options',
    body: 'Simple, hassle-free payment choices designed for your convenience at the time of inspection.',
    accent: 'red',
    badges: PAYMENT_METHODS,
  },
  {
    index: '05',
    title: 'FREE New Home Owners Tips Booklet',
    body: 'Every client receives a complimentary Galaxy New Home Owners Tips booklet packed with practical guidance to help maintain and protect your home long after closing day.',
    accent: 'blue',
  },
  {
    index: '06',
    title: 'Working Hand-in-Hand with Realtors',
    body: 'A reliable inspection partner for GTA real estate professionals and their clients—delivering punctual service, clear walkthroughs, and straightforward communication.',
    accent: 'red',
  },
]

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: (i % 3) * 0.08 + Math.floor(i / 3) * 0.08,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export default function WhyChooseSection() {
  return (
    <SectionTransition
      id="why-choose"
      className="relative overflow-hidden bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centered Minimal Editorial Header */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
            className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#1D4ED8] uppercase"
          >
            Why Choose Galaxy
          </motion.p>

          <StaggeredHeading
            text="Why Galaxy Home Inspections?"
            accentWords={['Galaxy']}
            redAccentWords={['Inspections?']}
            accentClassName="text-[#1D4ED8]"
            className="mt-3 justify-center font-display text-[clamp(2.1rem,4.2vw,3.4rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#062B66]"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-3 font-mono text-[11px] font-medium tracking-[0.16em] text-[#475569] uppercase"
          >
            Inspect · Protect · Peace of Mind
          </motion.p>
        </div>

        {/* 3-Column Editorial Hairline Grid */}
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-3 lg:mt-16 lg:gap-x-14 lg:gap-y-16">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const isRed = item.accent === 'red'

            return (
              <motion.div
                key={item.index}
                custom={idx}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="group relative flex flex-col border-t border-[#062B66]/14 pt-6 transition-colors duration-300 hover:border-[#1D4ED8]/45"
              >
                {/* Hover hairline highlight */}
                <span
                  aria-hidden="true"
                  className={`absolute -top-px left-0 h-[2px] w-12 origin-left transition-all duration-300 group-hover:w-24 ${
                    isRed ? 'bg-[#E31E24]' : 'bg-[#1D4ED8]'
                  }`}
                />

                <span
                  className={`font-mono text-[12px] font-semibold tracking-[0.14em] ${
                    isRed ? 'text-[#E31E24]' : 'text-[#1D4ED8]'
                  }`}
                >
                  {item.index}
                </span>

                <h3 className="mt-4 font-display text-[22px] leading-[1.2] font-bold tracking-[-0.02em] text-[#062B66] lg:text-[24px]">
                  {item.title}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
                  {item.body}
                </p>

                {item.badges && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.badges.map((badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center rounded-full border border-[#062B66]/12 bg-[#F8FAFC] px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.04em] text-[#062B66]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionTransition>
  )
}
