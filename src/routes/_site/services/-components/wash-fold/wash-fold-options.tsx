import {
  Box,
  chakra,
  Heading,
  HStack,
  Icon,
  Image,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react'
import foldImage from '#/assets/imagery/wash-per-kg-fold.webp'
import ironImage from '#/assets/imagery/wash-per-kg-iron.webp'
import icons from '#/config/icons'
import Reveal from '#/components/site/reveal'
import SiteButton from '#/components/site/site-button'
import SiteContainer from '#/components/site/site-container'
import { homeKgServices } from '#/data/home.data'
import { useSiteModals } from '#/hooks/use-site-modals'
import type { KgServiceDto } from '#/interfaces/site.dto'
import utils from '#/libs/utils'
import { m } from '#/paraglide/messages'

const bodies = {
  washFold: m.services_washFold_option_foldBody,
  washIron: m.services_washFold_option_ironBody,
} as const

const markIcons = {
  washFold: icons.laundry,
  washIron: icons.ironing,
} as const

/** Each card has its own colour and its own picture of folded clothes. */
const looks = {
  washFold: {
    image: foldImage,
    border: 'turquoise-blue.500',
    glow: 'rgba(46, 207, 220, 0.2)',
    tileFrom: '#4CD3DF',
    tileTo: '#24A9B5',
    tileShadow: 'rgba(46, 207, 220, 0.4)',
    bg: 'white',
    // The standard turquoise booking button.
    button: {},
  },
  washIron: {
    image: ironImage,
    border: 'amber-orange.500',
    glow: 'rgba(255, 137, 74, 0.2)',
    tileFrom: '#FFA368',
    tileTo: '#E46D33',
    tileShadow: 'rgba(255, 137, 74, 0.4)',
    bg: 'linear-gradient(135deg, #FFFFFF 42%, #FFF1E6 100%)',
    // The same booking button, in amber orange to match the card.
    button: {
      gradientFrom: 'amber-orange.400',
      gradientTo: 'amber-orange.500',
      boxShadow:
        '0 14px 34px rgba(255, 137, 74, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.4)',
    },
  },
} as const

/**
 * The picture's plain top and left edges melt into the card, so it reads as a
 * stack of clothes standing in the corner, not a photo pasted on.
 */
const pictureFade =
  'linear-gradient(to right, transparent 0%, #000 16%), linear-gradient(to bottom, transparent 0%, #000 8%)'

/** Three short strokes, a small touch of life next to a heading or a picture. */
function Ticks({ boxSize = 8 }: { boxSize?: number }) {
  return (
    <chakra.svg
      aria-hidden
      viewBox="0 0 32 32"
      boxSize={boxSize}
      color="amber-orange.500"
      css={{
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 3,
        strokeLinecap: 'round',
      }}
    >
      <path d="M6 22 L11 17" />
      <path d="M14 14 L18 6" />
      <path d="M20 22 L28 19" />
    </chakra.svg>
  )
}

function Option({ service }: { service: KgServiceDto }) {
  const { openBooking } = useSiteModals()
  const look = looks[service.id]

  return (
    <Box
      // The whole card is a click target: the button's ::after stretches over
      // it, so there is still one real button for a keyboard and a screen
      // reader, and no button inside a button.
      className="group"
      position="relative"
      overflow="hidden"
      h="full"
      rounded="28px"
      borderWidth="2px"
      borderColor={look.border}
      bg={look.bg}
      boxShadow={`0 18px 44px ${look.glow}, 0 2px 4px rgba(0, 23, 31, 0.04)`}
      transitionProperty="transform, box-shadow"
      transitionDuration="0.2s"
      _hover={{
        transform: 'translateY(-4px)',
        boxShadow: `0 26px 56px ${look.glow}, 0 2px 4px rgba(0, 23, 31, 0.05)`,
      }}
      _motionReduce={{ transition: 'none', _hover: { transform: 'none' } }}
    >
      <Stack gap={0} h="full" alignItems="flex-start" p={{ base: 5, sm: 7 }}>
        <HStack gap={3.5}>
          <Box
            flex="none"
            display="grid"
            placeItems="center"
            boxSize="52px"
            rounded="16px"
            color="white"
            bgGradient="to-br"
            gradientFrom={look.tileFrom}
            gradientTo={look.tileTo}
            boxShadow={`0 8px 18px ${look.tileShadow}`}
          >
            <Icon aria-hidden boxSize={6} as={markIcons[service.id]} />
          </Box>

          <Heading
            as="h3"
            fontSize={{ base: 'xl', md: '2xl' }}
            fontWeight="bold"
            lineHeight="1.15"
            color="site.ink"
          >
            {service.name()}
          </Heading>
        </HStack>

        <Text
          mt={4}
          maxW={{ base: '30ch', sm: '27ch' }}
          lineHeight="1.55"
          textWrap="pretty"
          color="site.ink-muted"
        >
          {bodies[service.id]()}
        </Text>

        <Text
          mt={5}
          px={5}
          py={1.5}
          rounded="full"
          fontFamily="display"
          fontSize={{ base: '2xl', md: '3xl' }}
          fontWeight="extrabold"
          lineHeight="1.2"
          fontVariantNumeric="tabular-nums"
          color="white"
          bg="amber-orange.600"
          boxShadow="0 10px 22px rgba(228, 109, 51, 0.32)"
        >
          {m.home_estimator_kgRate({ price: utils.toXaf(service.rate) })}
        </Text>

        <HStack mt={3} mb={5} gap={2} fontSize="md" color="site.ink-muted">
          <Icon aria-hidden boxSize={4.5} as={icons.weight} />
          <Text>{m.home_estimator_kgMin({ count: service.min })}</Text>
        </HStack>

        <SiteButton
          // Pushed to the bottom, so both cards have their button on one line.
          mt="auto"
          position="static"
          {...look.button}
          // No lift on the button itself: a moved button would shrink the
          // stretched click area. The whole card lifts instead.
          _hover={{ transform: 'none' }}
          _after={{
            content: '""',
            position: 'absolute',
            inset: 0,
            cursor: 'pointer',
          }}
          aria-haspopup="dialog"
          onClick={() => openBooking({ service: service.id })}
        >
          {m.services_washFold_option_choose()}
          <Icon aria-hidden boxSize={4} as={icons.forward} />
        </SiteButton>
      </Stack>

      <Image
        src={look.image}
        alt=""
        htmlWidth={366}
        htmlHeight={350}
        loading="lazy"
        position="absolute"
        insetInlineEnd="-8px"
        bottom="14px"
        w={{ base: '140px', sm: '47%' }}
        maxW="340px"
        mixBlendMode="multiply"
        pointerEvents="none"
        css={{ maskImage: pictureFade, maskComposite: 'intersect' }}
      />

      {service.id === 'washFold' ? (
        <Box
          position="absolute"
          pointerEvents="none"
          top={{ base: 4, sm: 8 }}
          insetInlineEnd={{ base: 16, sm: '34%' }}
          display={{ base: 'none', sm: 'block' }}
        >
          <Ticks />
        </Box>
      ) : (
        <Icon
          aria-hidden
          as={icons.sparkles}
          position="absolute"
          pointerEvents="none"
          top={{ base: 4, sm: 6 }}
          insetInlineEnd={{ base: 4, sm: 6 }}
          boxSize={{ base: 6, sm: 8 }}
          color="amber-orange.500"
        />
      )}
    </Box>
  )
}

/** The two kilo prices side by side, so a visitor picks one before booking. */
function WashFoldOptions() {
  return (
    <SiteContainer as="section" pt={{ base: 12, md: 16 }}>
      <Reveal maxW="680px" mb={{ base: 8, md: 11 }}>
        <Text
          as="span"
          display="inline-block"
          px={5}
          py={2}
          rounded="full"
          fontSize="xs"
          fontWeight="bold"
          letterSpacing="0.2em"
          fontFamily="label"
          textTransform="uppercase"
          color="white"
          bg="amber-orange.600"
          boxShadow="0 8px 18px rgba(228, 109, 51, 0.3)"
        >
          {m.services_washFold_options_eyebrow()}
        </Text>

        <Heading
          as="h2"
          mt={5}
          fontSize={{ base: '3xl', md: '5xl' }}
          fontWeight="bold"
          lineHeight="1.08"
          letterSpacing="-0.025em"
          textWrap="balance"
          color="site.ink"
        >
          {m.services_washFold_options_titleBefore()}{' '}
          <Text
            as="span"
            position="relative"
            display="inline-block"
            color="turquoise-blue.600"
          >
            {m.services_washFold_options_titleHighlight()}
            <chakra.svg
              aria-hidden
              position="absolute"
              insetInline={0}
              bottom="-12px"
              w="full"
              h="12px"
              viewBox="0 0 200 12"
              preserveAspectRatio="none"
              color="amber-orange.500"
              css={{
                fill: 'none',
                stroke: 'currentColor',
                strokeWidth: 3.5,
                strokeLinecap: 'round',
              }}
            >
              <path d="M3 8 C 50 2, 120 2, 197 6" />
            </chakra.svg>
          </Text>
        </Heading>

        <Text
          mt={5}
          fontSize={{ base: 'md', md: 'lg' }}
          lineHeight="1.65"
          textWrap="pretty"
          color="site.ink-muted"
        >
          {m.services_washFold_options_lead()}
        </Text>
      </Reveal>

      <SimpleGrid
        as="ul"
        listStyleType="none"
        columns={{ base: 1, md: 2 }}
        gap={{ base: 5, md: '26px' }}
      >
        {homeKgServices.map((service, index) => (
          <Reveal as="li" key={service.id} h="full" delay={index * 80}>
            <Option service={service} />
          </Reveal>
        ))}
      </SimpleGrid>
    </SiteContainer>
  )
}

export default WashFoldOptions
