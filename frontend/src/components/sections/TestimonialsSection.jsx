import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from 'swiper/modules'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import SectionTransition from '../ui/SectionTransition'
import StaggeredHeading from '../ui/StaggeredHeading'

import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const REVIEWS = [
  {
    id: 1,
    name: 'Daniel Kowalski',
    role: 'Home Buyer',
    location: 'Mississauga, ON',
    service: 'Thermal Imaging',
    rating: 5,
    quote:
      'The infrared thermal camera caught a subtle cool pocket behind the upstairs bathroom wall that nobody could see. Saved us thousands before closing day, and the digital report landed in my inbox that same evening.',
  },
  {
    id: 2,
    name: 'Priya Nair',
    role: 'First-Time Buyer',
    location: 'Markham, ON',
    service: '8K Drone Roof',
    rating: 5,
    quote:
      'Watching the 8K drone pull crystal-clear footage of the roof valleys and chimney flashing gave me total peace of mind on a steep two-story home. Incredibly professional and zero rushing.',
  },
  {
    id: 3,
    name: 'Marcus Bell',
    role: 'Real Estate Broker',
    location: 'Toronto, ON',
    service: 'Same-Day Report',
    rating: 5,
    quote:
      'My clients love Galaxy Home Inspections. They are fully insured, explain findings calmly without causing panic, and their same-day photo-rich report makes negotiations straightforward every time.',
  },
  {
    id: 4,
    name: 'Hannah Chen',
    role: 'Homeowner',
    location: 'Oakville, ON',
    service: 'Moisture Meter',
    rating: 5,
    quote:
      'I suspected dampness near our basement baseboards. Using their digital moisture meter, they mapped out the exact spots with elevated mold risk without putting a single hole in our drywall.',
  },
  {
    id: 5,
    name: 'Omar Al-Mansoor',
    role: 'Home Seller',
    location: 'Vaughan, ON',
    service: 'USB Power Testing',
    rating: 5,
    quote:
      'Attention to detail was next level—they even checked every built-in USB charging outlet with a digital power jack tester and flagged two faulty kitchen ports we fixed before listing.',
  },
  {
    id: 6,
    name: 'Sarah Jenkins',
    role: 'Home Buyer',
    location: 'North York, ON',
    service: 'Full Inspection',
    rating: 5,
    quote:
      'From the 8K drone roof pass to the moisture readings around the window frames, everything was documented clearly. Easily the cleanest inspection experience we have ever had in the GTA.',
  },
]

export default function TestimonialsSection() {
  const swiperRef = useRef(null)

  return (
    <SectionTransition
      id="reviews"
      className="relative overflow-hidden bg-[#F8FAFC] py-20 sm:py-28 lg:py-32"
    >
      {/* Background atmospheric gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#1D4ED8]/10 via-[#FFFFFF]/60 to-[#E31E24]/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="liquid-glass-pill mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
          >
            <div className="flex items-center gap-0.5 text-[#E31E24]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-current" />
              ))}
            </div>
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#062B66] uppercase">
              Client Reviews · 5.0 Rated
            </span>
          </motion.div>

          <StaggeredHeading
            text="Trusted Across the Greater Toronto Area"
            accentWords={['Trusted']}
            redAccentWords={['Toronto']}
            accentClassName="text-[#1D4ED8]"
            className="justify-center font-display text-[clamp(2.15rem,4.5vw,3.6rem)] leading-[1.05] font-extrabold tracking-[-0.03em] text-[#062B66]"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-[#334155]"
          >
            Real feedback from buyers, sellers, homeowners, and agents who relied
            on our diagnostics and same-day reporting.
          </motion.p>
        </div>

        {/* 3D Depth Coverflow Swiper Stage */}
        <div className="relative mt-14">
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper
            }}
            modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
            effect="coverflow"
            grabCursor
            centeredSlides
            loop
            speed={680}
            slidesPerView="auto"
            spaceBetween={16}
            autoplay={{
              delay: 4800,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            coverflowEffect={{
              rotate: 11,
              stretch: 0,
              depth: 190,
              modifier: 1.15,
              slideShadows: false,
            }}
            pagination={{ clickable: true }}
            className="galaxy-swiper"
          >
            {REVIEWS.map((review) => (
              <SwiperSlide key={review.id}>
                <article className="review-card liquid-glass relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-[2rem] p-7 sm:p-8 transition-all duration-500">
                  {/* Top Active Specular Accent Bar */}
                  <div
                    aria-hidden="true"
                    className="review-accent-bar absolute top-0 right-0 left-0 h-[4px] origin-left scale-x-0 bg-gradient-to-r from-[#062B66] via-[#2563EB] to-[#E31E24] opacity-0 transition-all duration-500"
                  />

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1 text-[#E31E24]">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <span className="liquid-glass-pill rounded-full px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.1em] text-[#1D4ED8] uppercase">
                      {review.service}
                    </span>
                  </div>

                  <Quote
                    aria-hidden="true"
                    className="mt-5 h-7 w-7 text-[#062B66]/18"
                  />

                  <blockquote className="mt-2.5 flex-1 text-[15.5px] leading-relaxed font-medium text-[#0B1B3B]">
                    “{review.quote}”
                  </blockquote>

                  <div className="mt-7 flex items-center gap-3.5 border-t border-[#062B66]/10 pt-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#062B66] to-[#1D4ED8] font-display text-[15px] font-bold text-white shadow-sm">
                      {review.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <p className="font-display text-[16px] font-bold text-[#062B66]">
                        {review.name}
                      </p>
                      <p className="text-[13px] text-[#475569]">
                        {review.role} · {review.location}
                      </p>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Liquid Glass Controls */}
          <div className="mt-4 flex items-center justify-center gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous testimonial"
              className="liquid-glass-pill flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-[#062B66] transition-colors hover:bg-white hover:text-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <ChevronLeft className="h-5 w-5" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next testimonial"
              className="liquid-glass-pill flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-[#062B66] transition-colors hover:bg-white hover:text-[#E31E24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <ChevronRight className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </SectionTransition>
  )
}
