import {
  Box,
  Heading,
  Icon,
  Link as ChakraLink,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import icons from '#/config/icons'
import CheckItem from '#/components/site/check-item'
import Reveal from '#/components/site/reveal'
import SectionHeading from '#/components/site/section-heading'
import SiteContainer from '#/components/site/site-container'
import { washFoldOtherServices, washFoldYes } from '#/data/services.data'
import { siteContact } from '#/data/site.data'
import { m } from '#/paraglide/messages'

const card = {
  p: { base: 6, md: 8 },
  rounded: '24px',
  bg: 'white',
  borderWidth: '1px',
  borderColor: 'rgba(0, 23, 31, 0.06)',
  boxShadow:
    '0 1px 2px rgba(0, 23, 31, 0.03), 0 12px 32px rgba(0, 23, 31, 0.04)',
} as const

/** What goes in wash per kg, and where everything else should go instead. */
function WashFoldFit() {
  return (
    <SiteContainer as="section" pt={{ base: 16, md: '96px' }}>
      <Reveal maxW="640px" mb={{ base: 8, md: 11 }}>
        <SectionHeading
          size="md"
          eyebrow={m.services_washFold_fit_eyebrow()}
          title={m.services_washFold_fit_title()}
          lead={m.services_washFold_fit_lead()}
        />
      </Reveal>

      <SimpleGrid columns={{ base: 1, lg: 2 }} gap="22px">
        <Reveal h="full">
          <Stack gap={4} h="full" {...card}>
            <Heading
              as="h3"
              fontSize="lg"
              fontWeight="semibold"
              color="site.ink"
            >
              {m.services_washFold_fit_yesTitle()}
            </Heading>
            <Stack as="ul" gap={3} listStyleType="none">
              {washFoldYes.map((item, index) => (
                <CheckItem as="li" key={index} label={item()} />
              ))}
            </Stack>
          </Stack>
        </Reveal>

        <Reveal delay={80} h="full">
          <Stack gap={4} h="full" {...card}>
            <Heading
              as="h3"
              fontSize="lg"
              fontWeight="semibold"
              color="site.ink"
            >
              {m.services_washFold_fit_noTitle()}
            </Heading>
            <Stack as="ul" gap={1} listStyleType="none">
              {washFoldOtherServices.map((item) => (
                <Box as="li" key={item.id}>
                  <ChakraLink
                    asChild
                    display="flex"
                    gap={3}
                    py={2}
                    alignItems="center"
                    justifyContent="space-between"
                    textDecoration="none"
                    color="site.ink-muted"
                    _hover={{ color: 'site.ink' }}
                  >
                    <Link to={item.to}>
                      <Stack as="span" gap={0}>
                        <Text as="span" fontSize="15px">
                          {item.items()}
                        </Text>
                        <Text
                          as="span"
                          fontSize="sm"
                          fontWeight="semibold"
                          color="turquoise-blue.700"
                        >
                          {item.service()}
                        </Text>
                      </Stack>
                      <Icon aria-hidden boxSize={4} as={icons.forward} />
                    </Link>
                  </ChakraLink>
                </Box>
              ))}
            </Stack>
          </Stack>
        </Reveal>
      </SimpleGrid>

      <Reveal mt={6}>
        <Text fontSize="14.5px" color="site.ink-muted" textWrap="pretty">
          {m.services_washFold_fit_note()} {m.services_compare_help()}{' '}
          <ChakraLink
            target="_blank"
            rel="noopener"
            href={siteContact.whatsappHref}
            fontWeight="semibold"
            color="turquoise-blue.700"
          >
            {m.services_compare_helpLink()}
          </ChakraLink>{' '}
          {m.services_compare_helpAfter()}
        </Text>
      </Reveal>
    </SiteContainer>
  )
}

export default WashFoldFit
