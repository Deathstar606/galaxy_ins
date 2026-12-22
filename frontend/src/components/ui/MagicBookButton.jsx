import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

/**
 * MagicBookButton
 * Attention-grabbing placeholder CTA with rotating specular blue/red border,
 * diagonal glass shimmer sweep, pulsing crimson live indicator, and tactile
 * spring feedback. Strictly a no-op placeholder on click.
 */
export default function MagicBookButton({
  className = '',
  size = 'md',
  label = 'Book an Inspection',
}) {
  const handlePlaceholderClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const sizeClasses =
    size === 'sm'
      ? 'px-4 py-2 text-[13px]'
      : size === 'lg'
        ? 'px-7 py-3.5 text-[15px]'
        : 'px-5 py-2.5 text-[14px]'

  return (
    <motion.button
      type="button"
      onClick={handlePlaceholderClick}
      whileHover={{ scale: 1.035, y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      aria-label={`${label} (coming soon)`}
      className={`magic-btn-ring group inline-flex shrink-0 cursor-pointer items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 ${className}`}
    >
      <span
        className={`magic-btn-shimmer relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#062B66] via-[#0B3C8D] to-[#062B66] font-semibold tracking-[-0.01em] text-white transition-all duration-300 group-hover:from-[#0A3885] group-hover:via-[#1D4ED8] group-hover:to-[#062B66] ${sizeClasses}`}
      >
        <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
          <span className="magic-dot-ping absolute inline-flex h-full w-full rounded-full bg-[#E31E24]" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF3B41]" />
        </span>
        <span className="relative z-10 whitespace-nowrap">{label}</span>
        <Sparkles className="relative z-10 h-3.5 w-3.5 text-white/90 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
      </span>
    </motion.button>
  )
}
