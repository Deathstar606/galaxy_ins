import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ShieldCheck } from "lucide-react";
import heroHome from "../../assets/hero-home.jpg";
import StaggeredHeading from "../ui/StaggeredHeading";

export default function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Crisp, low-mass spring for butter-smooth GPU-composited scroll tracking
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.25,
    restDelta: 0.0005,
  });

  // Continuous cinema dolly-in & parallax on background (transform only)
  const imageY = useTransform(smoothProgress, [0, 1], ["0%", "10%"]);
  const imageScale = useTransform(smoothProgress, [0, 1], [1, 1.14]);

  // Soft atmospheric transition veil blending organically into #F8FAFC
  const transitionVeilOpacity = useTransform(
    smoothProgress,
    [0.18, 0.92],
    [0, 0.55],
  );

  // 3-tier staggered foreground depth parallax (transform & opacity only)
  const eyebrowY = useTransform(smoothProgress, [0, 0.72], [0, -115]);
  const eyebrowOpacity = useTransform(
    smoothProgress,
    [0, 0.28, 0.72],
    [1, 1, 0],
  );

  const headlineY = useTransform(smoothProgress, [0, 0.78], [0, -80]);
  const headlineScale = useTransform(smoothProgress, [0, 0.78], [1, 0.965]);
  const headlineOpacity = useTransform(
    smoothProgress,
    [0, 0.34, 0.78],
    [1, 1, 0],
  );

  const ctaY = useTransform(smoothProgress, [0, 0.82], [0, -48]);
  const ctaOpacity = useTransform(smoothProgress, [0, 0.4, 0.82], [1, 1, 0]);

  const hudX = useTransform(smoothProgress, [0, 0.76], [0, 44]);
  const hudY = useTransform(smoothProgress, [0, 0.76], [0, -68]);
  const hudOpacity = useTransform(smoothProgress, [0, 0.32, 0.76], [1, 1, 0]);

  const cueY = useTransform(smoothProgress, [0, 0.2], [0, 16]);
  const cueOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);

  const handleExploreServices = () => {
    const el = document.getElementById("services");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[122svh] w-full bg-[#041D47] sm:h-[136svh]"
    >
      {/* Sticky Full-Viewport 100% Width Stage */}
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#041D47]">
        {/* Full-Bleed Background Image with Choreographed Load Reveal & Dolly-In */}
        <motion.div
          initial={{ scale: 1.1, opacity: 0.45 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 overflow-hidden will-change-transform"
        >
          <motion.img
            src={heroHome}
            alt="Modern suburban home in the Greater Toronto Area during golden hour"
            style={{ y: imageY, scale: imageScale }}
            className="h-full w-full object-cover object-center will-change-transform"
          />
        </motion.div>

        {/* Bottom-Left Corner Blue Gradient Only */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_74%_at_0%_100%,rgba(4,29,71,0.86)_0%,rgba(6,43,102,0.58)_34%,rgba(6,43,102,0.22)_58%,rgba(6,43,102,0.04)_76%,transparent_88%)]"
        />

        {/* Soft Scroll-Linked Light Transition Veil (blends smoothly into #services) */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: transitionVeilOpacity }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/15 via-[#F8FAFC]/35 to-[#F8FAFC] will-change-opacity"
        />

        {/* Hero Foreground Content — Expanded Full-Width Inner Container */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1480px] flex-col gap-6 px-5 pt-28 pb-14 sm:px-10 sm:pb-20 md:flex-row md:items-end md:justify-between lg:px-14">
          <div className="max-w-3xl">
            <motion.div
              style={{
                y: headlineY,
                scale: headlineScale,
                opacity: headlineOpacity,
              }}
              className="origin-left will-change-transform"
            >
              <StaggeredHeading
                as="h1"
                immediate
                delay={0.32}
                text="See Beyond What Meets the Eye."
                accentWords={["Beyond"]}
                accentClassName="text-[#93C5FD]"
                className="font-display text-[clamp(2.65rem,6.4vw,5.75rem)] leading-[0.97] font-extrabold tracking-[-0.035em] text-white drop-shadow-[0_8px_32px_rgba(4,29,71,0.4)]"
              />
            </motion.div>

            {/* Tier 3: Supporting Line & Primary CTA */}
            <motion.div
              style={{ y: ctaY, opacity: ctaOpacity }}
              className="will-change-transform"
            >
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.62,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-5 max-w-xl text-[16px] leading-relaxed font-normal text-white/88 sm:text-[19px]"
              >
                Precision home inspections across the Greater Toronto Area.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.78,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <motion.button
                  type="button"
                  onClick={handleExploreServices}
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[15px] font-bold tracking-[-0.01em] text-[#062B66] shadow-[0_18px_40px_-14px_rgba(4,29,71,0.6)] transition-colors hover:bg-[#EEF4FB] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Explore Services</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#062B66] text-white transition-transform duration-300 group-hover:translate-y-0.5 group-hover:bg-[#E31E24]">
                    <ArrowDown className="h-3.5 w-3.5" />
                  </span>
                </motion.button>
              </motion.div>
            </motion.div>
          </div>

          {/* Minimal Floating Glass Diagnostic Suite Pill on Desktop */}
          <motion.div
            style={{ x: hudX, y: hudY, opacity: hudOpacity }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="liquid-glass-dark hidden rounded-2xl px-5 py-4 will-change-transform md:block"
          >
            <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-white/65 uppercase">
              Diagnostic Suite
            </p>
            <div className="mt-2.5 flex items-center gap-3 text-[13px] font-semibold text-white">
              <span>Moisture</span>
              <span className="h-1 w-1 rounded-full bg-[#E31E24]" />
              <span>Thermal</span>
              <span className="h-1 w-1 rounded-full bg-[#60A5FA]" />
              <span>8K Drone</span>
              <span className="h-1 w-1 rounded-full bg-[#E31E24]" />
              <span>USB Test</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom-Center Scroll Cue */}
        <motion.div
          style={{ y: cueY, opacity: cueOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 drop-shadow-[0_2px_8px_rgba(4,29,71,0.65)] will-change-transform sm:bottom-14 sm:flex"
        >
          <span className="font-mono text-[10px] font-medium tracking-[0.2em] text-white/90 uppercase">
            Scroll to inspect
          </span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]"
          />
        </motion.div>
      </div>
    </section>
  );
}
