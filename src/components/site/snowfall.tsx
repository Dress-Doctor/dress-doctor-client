import { Box } from '@chakra-ui/react'

/**
 * Flakes are fixed, not random, so the server and the browser draw the same
 * thing. Each has a place across the page, a size, and its own speed and delay.
 */
const FLAKES = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 5) % 100}%`,
  size: 4 + ((i * 3) % 5),
  duration: 11 + ((i * 7) % 9),
  delay: -((i * 5) % 13),
  drift: i % 2 === 0 ? '24px' : '-24px',
}))

/**
 * Light snow over the whole page at Christmas. It ignores taps and clicks,
 * is hidden from screen readers, and stops for visitors who prefer less motion.
 */
function Snowfall() {
  return (
    <Box
      aria-hidden
      position="fixed"
      inset={0}
      overflow="hidden"
      pointerEvents="none"
      zIndex="banner"
      _motionReduce={{ display: 'none' }}
    >
      {FLAKES.map((flake, i) => (
        <Box
          key={i}
          position="absolute"
          top="-12px"
          rounded="full"
          bg="white"
          opacity={0.85}
          boxShadow="0 0 4px rgba(32, 41, 56, 0.35)"
          left={flake.left}
          boxSize={`${flake.size}px`}
          css={{ '--dd-snow-drift': flake.drift }}
          animation={`dd-snow ${flake.duration}s linear ${flake.delay}s infinite`}
        />
      ))}
    </Box>
  )
}

export default Snowfall
