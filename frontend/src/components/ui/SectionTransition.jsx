import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

/**
 * SectionTransition
 * Scroll-linked GPU-composited depth transition creating a fluid
 * architectural handoff as each section enters view.
 */
export default function SectionTransition({
  id,
  children,
  className = '',
  style,
}) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.28'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 165,
    damping: 28,
    mass: 0.3,
    restDelta: 0.0005,
  })

  const y = useTransform(smoothProgress, [0, 1], [28, 0])
  const scale = useTransform(smoothProgress, [0, 1], [0.985, 1])
  const opacity = useTransform(smoothProgress, [0, 1], [0.85, 1])

  return (
    <section
      id={id}
      ref={ref}
      style={style}
      className={`relative scroll-mt-24 ${className}`}
    >
      <motion.div
        style={{ y, scale, opacity }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  )
}
