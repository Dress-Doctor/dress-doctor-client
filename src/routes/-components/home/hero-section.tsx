import {
  Box,
  Center,
  Grid,
  Heading,
  HStack,
  Icon,
  Image,
  Link as ChakraLink,
  Stack,
  Text,
} from '@chakra-ui/react'
import { useEffect, useRef, useState } from 'react'
import type { BoxProps } from '@chakra-ui/react'
import heroImage from '#/assets/imagery/hero.webp'
import heroImage640 from '#/assets/imagery/hero-640.webp'
import christmasHero from '#/assets/imagery/hero-christmas.webp'
import christmasHero640 from '#/assets/imagery/hero-christmas-640.webp'
import { Link } from '@tanstack/react-router'
import icons from '#/config/icons'
import SiteButton from '#/components/site/site-button'
import SiteContainer from '#/components/site/site-container'
import StarRating from '#/components/site/star-rating'
import { isChristmasSeason } from '#/data/season.data'
import { homeAnchors, siteContact } from '#/data/site.data'
import { useSiteModals } from '#/hooks/use-site-modals'
import { m } from '#/paraglide/messages'
import FloatingCard from './floating-card'

/** Entrance motion shared by the hero's left column, staggered per element. */
const entrance = (delay: string) => ({
  animationName: 'slide-from-bottom, fade-in',
  animationDuration: '0.7s',
  animationDelay: delay,
  animationTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
  animationFillMode: 'both' as const,
  _motionReduce: { animation: 'none' },
})

/**
 * The Christmas picture has no frame. Its left side fades into the page, so
 * the headline reads as if it sits beside the picture, and its other edges
 * fade a little so it never looks like a box. Two fades are laid over each
 * other: one across, one down.
 */
const christmasFade =
  'linear-gradient(to right, transparent 0%, transparent 6%, #000 50%, #000 94%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 7%, #000 90%, transparent 100%)'

/**
 * At Christmas the hero is two columns from tablet width (768px), earlier than
 * the rest of the site (1024px), so a tablet is not left with a big empty gap
 * beside the picture. The headline is a little smaller until 1024px to fit.
 */
const TWO_COLUMNS = '@media (min-width: 768px)'

/**
 * On a phone the Christmas picture sits behind the top of the page, edge to
 * edge, and fades out towards the bottom. The headline starts over that faded
 * part, below her face. A soft light glow behind the words keeps them easy
 * to read.
 */
const christmasFadeOnPhone =
  'linear-gradient(to bottom, #000 0%, #000 52%, transparent 90%)'

/**
 * The Christmas picture on a phone is as tall as 44% of the screen (never
 * under 250px or over 438px), so the headline and the button come up into the
 * first screen on a short phone too. The text overlaps it by a third.
 */
const christmasPhonePictureHeight = 'clamp(250px, 44svh, 438px)'

/** A light glow behind words that sit over the picture. Phone only. */
const christmasTextGlow = {
  base: 'drop-shadow(0 0 8px rgba(251, 253, 253, 0.95)) drop-shadow(0 0 3px rgba(251, 253, 253, 0.9))',
  md: 'none',
}

/** A soft coloured cloud behind the hero. Decorative, and never interactive. */
function Glow(props: BoxProps) {
  return (
    <Box
      aria-hidden
      position="absolute"
      rounded="full"
      pointerEvents="none"
      display={{ base: 'none', md: 'block' }}
      _motionReduce={{ animation: 'none' }}
      {...props}
    />
  )
}

function HeroSection() {
  const { openBooking } = useSiteModals()
  const christmas = isChristmasSeason()
  const image = christmas ? christmasHero : heroImage
  const image640 = christmas ? christmasHero640 : heroImage640

  // On a phone at Christmas the headline sits lower, so the booking button can
  // start below the first screen. While it does, a bar at the bottom of the
  // screen offers it, so the visitor never has to guess to scroll.
  const bookRef = useRef<HTMLDivElement>(null)
  const [buttonBelowFold, setButtonBelowFold] = useState(false)

  // Tell the page the bar is showing, so the floating WhatsApp button moves up.
  useEffect(() => {
    const root = document.documentElement
    if (christmas && buttonBelowFold) root.dataset.ctaBar = ''
    return () => {
      delete root.dataset.ctaBar
    }
  }, [christmas, buttonBelowFold])

  useEffect(() => {
    const node = bookRef.current
    if (!christmas || !node) return

    // Counts as shown only when the whole button is on screen, so a button
    // that just peeks in at the bottom still gets the bar. It is measured on
    // scroll, resize and when the layout moves (fonts and images loading).
    const measure = () => {
      const { top, bottom } = node.getBoundingClientRect()
      setButtonBelowFold(
        bottom > window.innerHeight && top > window.innerHeight / 2,
      )
    }

    measure()
    void document.fonts.ready.then(measure)
    window.addEventListener('load', measure)
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    const resizeObserver =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    resizeObserver?.observe(document.body)
    return () => {
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
      window.removeEventListener('load', measure)
      resizeObserver?.disconnect()
    }
  }, [christmas])

  // The order of the text column on a phone at Christmas: the booking buttons
  // come straight after the headline, then the paragraph. From 768px up the
  // page order is used.
  const phoneOrder = (position: number) =>
    christmas ? { base: position, md: 0 } : undefined

  return (
    <Box as="section" position="relative">
      <Glow
        top="-140px"
        right="-160px"
        boxSize="720px"
        animation="dd-drift 14s ease-in-out infinite"
        bgImage="radial-gradient(circle, rgba(46, 207, 220, 0.16) 0%, rgba(46, 207, 220, 0.05) 40%, transparent 68%)"
      />
      <Glow
        bottom="-120px"
        left="-180px"
        boxSize="560px"
        animation="dd-drift 18s ease-in-out infinite reverse"
        bgImage="radial-gradient(circle, rgba(255, 137, 74, 0.09) 0%, transparent 65%)"
      />
      <Glow
        top="120px"
        left="44%"
        boxSize="380px"
        borderWidth="1px"
        borderColor="rgba(46, 207, 220, 0.14)"
      />

      <SiteContainer position="relative" pt={{ base: 12, lg: '84px' }} pb={24}>
        <Grid
          gap={christmas ? undefined : { base: 12, lg: 16 }}
          alignItems="center"
          templateColumns={
            christmas ? undefined : { base: '1fr', lg: '1.05fr 1fr' }
          }
          css={
            christmas
              ? {
                  gap: '48px',
                  gridTemplateColumns: '1fr',
                  [TWO_COLUMNS]: {
                    gap: '32px',
                    gridTemplateColumns: '1.05fr 1fr',
                  },
                  '@media (min-width: 1024px)': { gap: '64px' },
                }
              : undefined
          }
        >
          <Stack gap={0} position="relative" zIndex={1}>
            <HStack
              gap={2.5}
              px={4}
              py={2}
              rounded="full"
              alignSelf="flex-start"
              fontSize="12.5px"
              fontWeight="semibold"
              letterSpacing="0.1em"
              fontFamily="label"
              textTransform="uppercase"
              color="turquoise-blue.700"
              bg="rgba(255, 255, 255, 0.7)"
              borderWidth="1px"
              borderColor="rgba(46, 207, 220, 0.3)"
              boxShadow="0 4px 16px rgba(46, 207, 220, 0.12)"
              backdropFilter="blur(8px)"
              {...entrance('0s')}
            >
              <Box
                boxSize="7px"
                rounded="full"
                bg="turquoise-blue.500"
                boxShadow="0 0 0 4px rgba(46, 207, 220, 0.18)"
              />
              {m.home_hero_badge()}
            </HStack>

            <Heading
              as="h1"
              mt="26px"
              order={phoneOrder(1)}
              filter={christmas ? christmasTextGlow : undefined}
              fontSize={
                christmas
                  ? { base: '34px', md: '42px', lg: '52px', xl: '64px' }
                  : { base: '40px', md: '52px', xl: '64px' }
              }
              fontWeight="semibold"
              lineHeight="1.03"
              letterSpacing="-0.028em"
              textWrap="balance"
              // No entrance animation: the heading is the first thing a
              // visitor reads and usually the largest element on screen, so
              // it paints at once rather than fading in.
            >
              {m.home_hero_titleBefore()}{' '}
              <Text
                as="span"
                bgGradient="to-r"
                gradientFrom="#24B9C6"
                gradientTo="#FF894A"
                bgClip="text"
                color="transparent"
              >
                {m.home_hero_titleHighlight()}
              </Text>
              {m.home_hero_titleAfter()}
            </Heading>

            <Text
              mt="22px"
              order={phoneOrder(3)}
              maxW="48ch"
              fontSize={{ base: 'md', md: '18.5px' }}
              lineHeight="1.65"
              textWrap="pretty"
              color="site.ink-muted"
              {...entrance('0.16s')}

              filter={christmas ? christmasTextGlow : undefined}
            >
              {m.home_hero_subtitle()}
            </Text>

            <HStack
              order={phoneOrder(2)}
              gap={3.5}
              mt={christmas ? { base: '20px', md: '34px' } : '34px'}
              wrap="wrap"
              alignSelf="flex-start"
              {...entrance('0.24s')}
            >
              <Box ref={bookRef}>
                <SiteButton
                  aria-haspopup="dialog"
                  onClick={() => openBooking()}
                >
                  {m.home_hero_ctaPrimary()}
                  <Icon aria-hidden boxSize={4} as={icons.forward} />
                </SiteButton>
              </Box>

              <SiteButton asChild variant="glass" px="30px">
                <Link to="/" hash={homeAnchors.estimate}>
                  {m.home_hero_ctaSecondary()}
                </Link>
              </SiteButton>
            </HStack>

            <ChakraLink
              mt="22px"
              order={phoneOrder(4)}
              gap={2.5}
              alignSelf="flex-start"
              fontSize="14.5px"
              fontWeight="medium"
              textDecoration="none"
              color="site.ink-muted"
              target="_blank"
              rel="noopener"
              href={siteContact.whatsappHref}
              _hover={{ color: 'site.ink' }}
              {...entrance('0.32s')}
            >
              <Center
                flex="none"
                boxSize="27px"
                rounded="full"
                bg="site.whatsapp"
                boxShadow="0 4px 12px rgba(37, 211, 102, 0.35)"
              >
                <Icon
                  aria-hidden
                  boxSize={3.5}
                  color="white"
                  as={icons.whatsappBrand}
                />
              </Center>
              {m.home_hero_whatsapp()}
            </ChakraLink>

            <HStack
              gap={3}
              mt={9}
              wrap="wrap"
              order={phoneOrder(5)}
              {...entrance('0.4s')}
            >
              <StarRating label={m.home_testimonials_a11y_rating()} />
              <Text fontSize="sm" color="site.ink-muted">
                <Text
                  as="span"
                  fontFamily="display"
                  fontWeight="bold"
                  color="site.ink"
                >
                  {m.home_hero_ratingScore()}
                </Text>{' '}
                {m.home_hero_rating()}
              </Text>
            </HStack>
          </Stack>

          <Box
            position="relative"
            // At Christmas the picture reaches back under the headline, which
            // is why the text column sits above it.
            css={
              christmas
                ? {
                    // Phone: above the headline and out to the screen edges
                    // (the page gutter is 20px).
                    order: -1,
                    marginInline: '-20px',
                    marginTop: '-48px',
                    marginBottom: `calc(${christmasPhonePictureHeight} * -0.34)`,
                    [TWO_COLUMNS]: {
                      order: 0,
                      marginInline: 0,
                      marginLeft: '-16%',
                      marginTop: 0,
                      marginBottom: 0,
                    },
                  }
                : undefined
            }
            animationName="slide-from-bottom, fade-in"
            animationDuration="0.9s"
            animationDelay="0.2s"
            animationTimingFunction="cubic-bezier(0.16, 1, 0.3, 1)"
            animationFillMode="both"
            _motionReduce={{ animation: 'none' }}
          >
            <Box
              aria-hidden
              position="absolute"
              inset="24px -20px -28px 20px"
              rounded="32px"
              filter="blur(2px)"
              transform="rotate(2.5deg)"
              bgGradient="to-br"
              gradientFrom="rgba(46, 207, 220, 0.22)"
              gradientTo="rgba(255, 137, 74, 0.12)"
              display={christmas ? 'none' : { base: 'none', md: 'block' }}
            />

            <Image
              src={image}
              // Phones get the 640px file; the full 1008px one is only
              // fetched for wide or high-density screens.
              srcSet={`${image640} 640w, ${image} 1008w`}
              sizes={
                christmas
                  ? '(min-width: 80rem) 580px, (min-width: 48rem) 50vw, 100vw'
                  : '(min-width: 80rem) 580px, (min-width: 64rem) 46vw, 100vw'
              }
              alt={
                christmas
                  ? m.home_hero_christmasImageAlt()
                  : m.home_hero_imageAlt()
              }
              htmlWidth={1008}
              htmlHeight={christmas ? 1008 : 1066}
              fetchPriority="high"
              position="relative"
              w="full"
              h={
                christmas
                  ? { base: christmasPhonePictureHeight, md: 'auto' }
                  : { base: '340px', md: '460px', xl: '520px' }
              }
              aspectRatio={christmas ? { base: 'auto', md: 1 } : undefined}
              objectFit="cover"
              // Cropped from the left on a phone, so she is nearer the middle.
              objectPosition={
                christmas ? { base: 'right 6%', md: 'right' } : undefined
              }
              rounded={christmas ? undefined : '28px'}
              boxShadow={
                christmas
                  ? undefined
                  : '0 40px 80px rgba(0, 23, 31, 0.22), 0 2px 4px rgba(0, 23, 31, 0.08)'
              }
              css={
                christmas
                  ? {
                      maskImage: christmasFadeOnPhone,
                      WebkitMaskImage: christmasFadeOnPhone,
                      [TWO_COLUMNS]: {
                        maskImage: christmasFade,
                        maskComposite: 'intersect',
                        WebkitMaskImage: christmasFade,
                        WebkitMaskComposite: 'source-in',
                      },
                    }
                  : undefined
              }
            />

            <FloatingCard
              accent="turquoise"
              icon={icons.pickups}
              // On a phone the headline starts over the picture, so no cards.
              display={christmas ? { base: 'none', md: 'flex' } : undefined}
              top={{ base: 4, md: '26px' }}
              right={{ base: 4, md: '-22px' }}
              title={m.home_hero_cardPickupTitle()}
              subtitle={m.home_hero_cardPickupSub()}
              animation="dd-float 5s ease-in-out infinite"
            />

            <FloatingCard
              accent="amber"
              icon={icons.clock}
              display={christmas ? { base: 'none', md: 'flex' } : undefined}
              bottom={{ base: 4, md: '34px' }}
              left={{ base: 4, md: christmas ? '14%' : '-26px' }}
              title={m.home_hero_cardEtaTitle()}
              subtitle={m.home_hero_cardEtaSub()}
              animation="dd-float-far 6.5s ease-in-out 0.8s infinite"
            />

            <HStack
              gap={2.5}
              px={4}
              py={3}
              rounded="16px"
              position="absolute"
              top="46%"
              left={christmas ? '8%' : '-34px'}
              bg="rgba(32, 41, 56, 0.86)"
              backdropFilter="blur(12px)"
              boxShadow="0 18px 40px rgba(0, 23, 31, 0.3)"
              animation="dd-float 7.5s ease-in-out 1.6s infinite"
              display={{ base: 'none', xl: 'flex' }}
              _motionReduce={{ animation: 'none' }}
            >
              <Icon
                aria-hidden
                boxSize={4}
                as={icons.check}
                strokeWidth="2.4"
                color="turquoise-blue.500"
              />
              <Text fontSize="13px" fontWeight="semibold" color="white">
                {m.home_hero_cardOrder()}
              </Text>
            </HStack>
          </Box>
        </Grid>
      </SiteContainer>

      {christmas && (
        <Box
          position="fixed"
          insetInline={0}
          bottom={0}
          zIndex="sticky"
          display={{ base: 'block', md: 'none' }}
          px={5}
          pt={3}
          pb="calc(12px + env(safe-area-inset-bottom))"
          bg="rgba(255, 255, 255, 0.92)"
          backdropFilter="blur(12px)"
          borderTopWidth="1px"
          borderColor="rgba(0, 23, 31, 0.08)"
          transform={buttonBelowFold ? 'none' : 'translateY(100%)'}
          visibility={buttonBelowFold ? 'visible' : 'hidden'}
          transitionProperty="transform, visibility"
          transitionDuration="moderate"
          _motionReduce={{ transition: 'none' }}
        >
          <SiteButton
            w="full"
            aria-haspopup="dialog"
            onClick={() => openBooking()}
          >
            {m.home_hero_ctaPrimary()}
            <Icon aria-hidden boxSize={4} as={icons.forward} />
          </SiteButton>
        </Box>
      )}

      <Center pb="26px" position="relative">
        <Icon
          aria-hidden
          boxSize={5}
          as={icons.chevronDown}
          color="site.ink-muted"
          animation="dd-bounce 1.8s ease-in-out infinite"
          _motionReduce={{ animation: 'none' }}
        />
      </Center>
    </Box>
  )
}

export default HeroSection
