import {
  Box,
  Heading,
  HStack,
  Icon,
  Image,
  Link as ChakraLink,
  Text,
} from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import heroImage from '#/assets/imagery/wash-per-kg-hero.webp'
import heroImage900 from '#/assets/imagery/wash-per-kg-hero-900.webp'
import icons from '#/config/icons'
import Reveal from '#/components/site/reveal'
import SiteButton from '#/components/site/site-button'
import SiteContainer from '#/components/site/site-container'
import { siteContact, sitePaths } from '#/data/site.data'
import { useSiteModals } from '#/hooks/use-site-modals'
import { m } from '#/paraglide/messages'

const bloom = [
  'radial-gradient(700px 360px at 88% 8%, rgba(255, 137, 74, 0.1), transparent 65%)',
  'radial-gradient(900px 480px at 8% 90%, rgba(46, 207, 220, 0.14), transparent 60%)',
].join(', ')

/**
 * From tablet width (768px), as on the home page, the picture sits beside the
 * text and reaches the right edge of the screen. Only its left side, a plain
 * wall, fades into the page, so the title reads as if it sits beside the
 * picture. The other edges stay sharp.
 */
const TWO_COLUMNS = '@media (min-width: 768px)'
const fadeLeft = 'linear-gradient(to right, transparent 0%, #000 28%)'

/**
 * On a phone the picture fades out towards the bottom, as on the home page.
 * The breadcrumb and the title start over that faded part.
 */
const fadeOnPhone =
  'linear-gradient(to bottom, #000 0%, #000 52%, transparent 90%)'

/** A light glow behind words that sit over the picture. Phone only. */
const textGlow = {
  base: 'drop-shadow(0 0 8px rgba(251, 253, 253, 0.95)) drop-shadow(0 0 3px rgba(251, 253, 253, 0.9))',
  md: 'none',
}

/**
 * On a phone the picture sits at the top of the page, edge to edge, and is as
 * tall as 44% of the screen (never under 250px or over 438px), so the title
 * and the buttons come up into the first screen. The text overlaps it by
 * about a third.
 */
const phonePictureHeight = 'clamp(250px, 44svh, 438px)'

/** A short fact next to the buttons: the price, the delivery, the payment. */
function Chip({ icon, label }: { icon: typeof icons.check; label: string }) {
  return (
    <HStack
      gap={2}
      px={3.5}
      py={2}
      rounded="full"
      bg="white"
      fontSize="13.5px"
      fontWeight="medium"
      whiteSpace="nowrap"
      color="site.ink"
      borderWidth="1px"
      borderColor="rgba(0, 23, 31, 0.08)"
    >
      <Icon aria-hidden boxSize={4} as={icon} color="turquoise-blue.700" />
      {label}
    </HStack>
  )
}

/** Where you are, the title, the price and the two ways to book. */
function WashFoldHero() {
  const { openBooking } = useSiteModals()

  return (
    <Box
      as="section"
      position="relative"
      overflow="hidden"
      bgImage={bloom}
      display="flex"
      flexDirection="column"
    >
      <Box
        // Phone: above the text and out to the screen edges (the page gutter
        // is 20px). Tablet and up: behind the text, on the right.
        order={{ base: -1, md: 0 }}
        position={{ base: 'relative', md: 'absolute' }}
        insetBlock={{ md: 0 }}
        insetInlineEnd={{ md: 0 }}
        w={{ base: 'auto', md: '52%' }}
        mx={{ base: '-20px', md: 0 }}
        mb={{ base: `calc(${phonePictureHeight} * -0.3)`, md: 0 }}
        pointerEvents="none"
        animationName="slide-from-bottom, fade-in"
        animationDuration="0.9s"
        animationDelay="0.2s"
        animationTimingFunction="cubic-bezier(0.16, 1, 0.3, 1)"
        animationFillMode="both"
        _motionReduce={{ animation: 'none' }}
      >
        <Image
          src={heroImage}
          // Phones get the 900px file; the full one is only fetched for wide
          // or high-density screens.
          srcSet={`${heroImage900} 900w, ${heroImage} 1672w`}
          sizes="(min-width: 48rem) 52vw, 100vw"
          alt={m.services_washFold_hero_imageAlt()}
          htmlWidth={1672}
          htmlHeight={941}
          fetchPriority="high"
          w="full"
          h={{ base: phonePictureHeight, md: 'full' }}
          objectFit="cover"
          // Cropped from the left, so the scale and the bag are nearer the
          // middle.
          objectPosition="right 12%"
          css={{
            maskImage: fadeOnPhone,
            WebkitMaskImage: fadeOnPhone,
            [TWO_COLUMNS]: {
              maskImage: fadeLeft,
              WebkitMaskImage: fadeLeft,
            },
          }}
        />
      </Box>

      <SiteContainer
        position="relative"
        zIndex={1}
        pt={{ base: 0, md: 14 }}
        pb={{ base: 4, md: 14 }}
        minH={{ md: '500px' }}
        display={{ md: 'flex' }}
        alignItems="center"
      >
        <Box maxW={{ md: '52%', lg: '600px' }}>
          <Box
            as="nav"
            aria-label={m.services_a11y_breadcrumb()}
            filter={textGlow}
          >
            <HStack
              as="ol"
              listStyleType="none"
              wrap="wrap"
              gap={2}
              fontSize="13px"
              color="site.ink-muted"
            >
              <HStack as="li" gap={2}>
                <ChakraLink
                  asChild
                  gap={1.5}
                  color="site.ink-muted"
                  _hover={{ color: 'site.ink' }}
                >
                  <Link to={sitePaths.home}>
                    <Icon aria-hidden boxSize={3.5} as={icons.home} />
                    {m.services_breadcrumb_home()}
                  </Link>
                </ChakraLink>
              </HStack>
              <Text as="li" aria-hidden color="site.ink-subtle">
                /
              </Text>
              <HStack as="li" gap={2}>
                <ChakraLink
                  asChild
                  color="site.ink-muted"
                  _hover={{ color: 'site.ink' }}
                >
                  <Link to={sitePaths.services}>{m.site_nav_services()}</Link>
                </ChakraLink>
              </HStack>
              <Text as="li" aria-hidden color="site.ink-subtle">
                /
              </Text>
              <Text
                as="li"
                aria-current="page"
                fontWeight="semibold"
                color="site.ink"
              >
                {m.site_service_washFold_name()}
              </Text>
            </HStack>
          </Box>

          <Reveal>
            <Heading
              as="h1"
              filter={textGlow}
              mt={{ base: 4, md: 6 }}
              maxW="16ch"
              fontSize="clamp(34px, 5.4vw, 60px)"
              fontWeight="semibold"
              lineHeight="1.04"
              letterSpacing="-0.028em"
              textWrap="balance"
              color="site.ink"
            >
              {m.services_washFold_hero_title()}
            </Heading>

            <Text
              mt={4}
              maxW="52ch"
              filter={textGlow}
              fontSize={{ base: 'md', md: 'lg' }}
              lineHeight="1.6"
              textWrap="pretty"
              color="site.ink-muted"
            >
              {m.services_washFold_hero_lead()}
            </Text>

            <Text
              mt={5}
              fontFamily="display"
              fontSize="xl"
              fontWeight="bold"
              fontVariantNumeric="tabular-nums"
              color="amber-orange.500"
            >
              {m.site_service_washFold_price()}
            </Text>

            <HStack mt={6} gap={3} rowGap={3} wrap="wrap">
              <SiteButton
                aria-haspopup="dialog"
                onClick={() => openBooking({ service: 'washFold' })}
              >
                {m.site_nav_bookPickup()}
                <Icon aria-hidden boxSize={4} as={icons.forward} />
              </SiteButton>

              <SiteButton asChild variant="glass">
                <ChakraLink
                  target="_blank"
                  rel="noopener"
                  href={siteContact.whatsappHref}
                >
                  <Icon
                    aria-hidden
                    boxSize={4.5}
                    as={icons.whatsappBrand}
                    color="site.whatsapp"
                  />
                  {m.home_cta_whatsapp()}
                </ChakraLink>
              </SiteButton>
            </HStack>

            <HStack
              mt={6}
              gap={2.5}
              // One line from tablet width. The row may run past the text
              // column, over the picture.
              wrap={{ base: 'wrap', md: 'nowrap' }}
              w={{ md: 'max-content' }}
            >
              <Chip
                icon={icons.truck}
                label={m.home_estimator_freeDelivery()}
              />
              <Chip icon={icons.clock} label={m.home_hero_cardEtaTitle()} />
              <Chip
                icon={icons.wallet}
                label={m.services_washFold_hero_chipPay()}
              />
            </HStack>
          </Reveal>
        </Box>
      </SiteContainer>
    </Box>
  )
}

export default WashFoldHero
