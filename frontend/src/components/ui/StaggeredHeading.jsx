import { motion } from 'framer-motion'

/**
 * StaggeredHeading
 * Splits a heading into words inside masked containers and reveals them
 * with a crisp spring-staggered upward entrance when scrolled into view.
 */
export default function StaggeredHeading({
  as: Tag = 'h2',
  text,
  accentWords = [],
  accentClassName = 'text-[#1D4ED8]',
  redAccentWords = [],
  className = '',
  delay = 0,
  immediate = false,
}) {
  const words = text.split(' ')

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.065,
        delayChildren: delay,
      },
    },
  }

  const wordVariants = {
    hidden: {
      y: '112%',
      opacity: 0,
      rotateZ: 1.5,
    },
    visible: {
      y: '0%',
      opacity: 1,
      rotateZ: 0,
      transition: {
        type: 'spring',
        stiffness: 110,
        damping: 18,
        mass: 0.85,
      },
    },
  }

  const cleanWord = (w) => w.replace(/[.,!?;:]/g, '').toLowerCase()
  const accentSet = new Set(accentWords.map(cleanWord))
  const redSet = new Set(redAccentWords.map(cleanWord))

  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        aria-hidden="true"
        className="inline-flex flex-wrap gap-x-[0.26em] gap-y-[0.06em]"
        variants={containerVariants}
        initial="hidden"
        {...(immediate
          ? { animate: 'visible' }
          : { whileInView: 'visible', viewport: { once: true, amount: 0.25 } })}
      >
        {words.map((word, index) => {
          const normalized = cleanWord(word)
          const isRed = redSet.has(normalized)
          const isBlue = accentSet.has(normalized)

          return (
            <span
              key={`${word}-${index}`}
              className="inline-block overflow-hidden py-[0.06em] align-bottom"
            >
              <motion.span
                variants={wordVariants}
                className={`inline-block will-change-transform ${
                  isRed
                    ? 'text-[#E31E24]'
                    : isBlue
                      ? accentClassName
                      : ''
                }`}
              >
                {word}
                {index < words.length - 1 ? ' ' : ''}
              </motion.span>
            </span>
          )
        })}
      </motion.span>
    </Tag>
  )
}
