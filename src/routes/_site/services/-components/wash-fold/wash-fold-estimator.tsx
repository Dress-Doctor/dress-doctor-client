import {
  Box,
  Flex,
  Grid,
  Icon,
  RadioCard,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react'
import { useState } from 'react'
import icons from '#/config/icons'
import CheckItem from '#/components/site/check-item'
import Reveal from '#/components/site/reveal'
import SectionHeading from '#/components/site/section-heading'
import SiteButton from '#/components/site/site-button'
import SiteContainer from '#/components/site/site-container'
import { KG_DEFAULT, KG_MAX, homeKgServices } from '#/data/home.data'
import { useSiteModals } from '#/hooks/use-site-modals'
import type { KgServiceIdDto } from '#/interfaces/site.dto'
import utils from '#/libs/utils'
import { m } from '#/paraglide/messages'
import QuantityStepper from '#/routes/-components/home/quantity-stepper'

/**
 * A price check for the two kilo services only. The home page one also counts
 * pieces; here a visitor already chose to wash by weight, so it is just the
 * service and the kilos. The quantities stay in the page: they are a rough
 * guess, and the rider weighs the real load at the door.
 */
function WashFoldEstimator() {
  const { openBooking } = useSiteModals()
  const [serviceId, setServiceId] = useState<KgServiceIdDto>('washFold')
  const [kg, setKg] = useState(KG_DEFAULT)

  const service =
    homeKgServices.find((item) => item.id === serviceId) ?? homeKgServices[0]
  const charged = Math.max(kg, service.min)

  // A smaller minimum never lowers the load; a larger one lifts it to fit.
  const select = (id: KgServiceIdDto) => {
    const next = homeKgServices.find((item) => item.id === id)
    if (!next) return
    setServiceId(id)
    setKg((value) => Math.max(value, next.min))
  }

  return (
    <SiteContainer as="section" pt={{ base: 16, md: '96px' }}>
      <Reveal
        position="relative"
        overflow="hidden"
        rounded="32px"
        bg="dark-bluish-gray.500"
      >
        <Box
          aria-hidden
          position="absolute"
          top="-160px"
          right="-120px"
          boxSize="520px"
          rounded="full"
          pointerEvents="none"
          bgImage="radial-gradient(circle, rgba(46, 207, 220, 0.22) 0%, transparent 65%)"
        />

        <Grid
          position="relative"
          px={{ base: 6, md: 16 }}
          py={{ base: 12, md: 20 }}
          gap={{ base: 10, lg: '60px' }}
          alignItems="center"
          templateColumns={{ base: '1fr', lg: '1fr 1.1fr' }}
        >
          <Stack gap={0}>
            <SectionHeading
              tone="light"
              size="md"
              eyebrow={m.services_washFold_estimate_eyebrow()}
              title={m.services_washFold_estimate_title()}
              lead={m.services_washFold_estimate_lead()}
            />
            <Stack gap={3.5} mt={7} maxW="46ch">
              <CheckItem tone="light" label={m.home_estimator_perkNoHidden()} />
              <CheckItem tone="light" label={m.home_estimator_perkPickup()} />
              <CheckItem tone="light" label={m.home_estimator_perkPay()} />
            </Stack>
          </Stack>

          <Box
            p={{ base: 5, md: '30px' }}
            rounded="24px"
            bg="rgba(255, 255, 255, 0.96)"
            boxShadow="0 40px 80px rgba(0, 23, 31, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.8)"
          >
            <RadioCard.Root
              value={serviceId}
              aria-label={m.home_estimator_a11y_kgService()}
              onValueChange={(event) =>
                event.value && select(event.value as KgServiceIdDto)
              }
            >
              <SimpleGrid columns={{ base: 1, sm: 2 }} gap={2.5}>
                {homeKgServices.map((item) => (
                  <RadioCard.Item
                    key={item.id}
                    value={item.id}
                    cursor="pointer"
                    rounded="16px"
                    bg="white"
                    borderWidth="1.5px"
                    borderColor="rgba(0, 23, 31, 0.1)"
                    transitionProperty="border-color, background, box-shadow"
                    transitionDuration="moderate"
                    _hover={{ borderColor: 'rgba(0, 23, 31, 0.25)' }}
                    _focusVisible={{
                      outline: '2px solid',
                      outlineColor: 'turquoise-blue.700',
                      outlineOffset: '2px',
                    }}
                    _checked={{
                      bg: 'rgba(46, 207, 220, 0.08)',
                      borderColor: '#24B9C6',
                      boxShadow: '0 4px 14px rgba(46, 207, 220, 0.2)',
                    }}
                  >
                    <RadioCard.ItemHiddenInput />
                    <RadioCard.ItemControl
                      p={3.5}
                      gap={2}
                      alignItems="flex-start"
                    >
                      <RadioCard.ItemContent gap={1}>
                        <RadioCard.ItemText
                          fontSize="14.5px"
                          fontWeight="semibold"
                          lineHeight="1.3"
                          color="site.ink"
                        >
                          {item.name()}
                        </RadioCard.ItemText>
                        <RadioCard.ItemDescription
                          fontFamily="display"
                          fontSize="13px"
                          fontVariantNumeric="tabular-nums"
                          whiteSpace="nowrap"
                          fontWeight="semibold"
                          color="site.ink"
                        >
                          {m.home_estimator_kgRate({
                            price: utils.toXaf(item.rate),
                          })}
                        </RadioCard.ItemDescription>
                        <RadioCard.ItemDescription
                          fontSize="12.5px"
                          color="site.ink-muted"
                        >
                          {m.home_estimator_kgMin({ count: item.min })}
                        </RadioCard.ItemDescription>
                      </RadioCard.ItemContent>
                      <RadioCard.ItemIndicator
                        boxSize={4}
                        borderColor="rgba(0, 23, 31, 0.25)"
                        _checked={{ bg: '#24B9C6', borderColor: '#24B9C6' }}
                      />
                    </RadioCard.ItemControl>
                  </RadioCard.Item>
                ))}
              </SimpleGrid>
            </RadioCard.Root>

            <Flex
              mt="22px"
              gap={4}
              rowGap={5}
              wrap="wrap"
              align="center"
              justify="space-between"
            >
              <Stack gap={0.5}>
                <Text fontSize="15.5px" fontWeight="semibold" color="site.ink">
                  {m.home_estimator_kgQuestion()}
                </Text>
                <Text fontSize="13px" color="site.ink-muted">
                  {m.home_estimator_kgHint()}
                </Text>
              </Stack>

              <QuantityStepper
                value={m.home_estimator_kgUnit({ count: kg })}
                canDecrease={kg > service.min}
                canIncrease={kg < KG_MAX}
                decreaseLabel={m.home_estimator_a11y_decreaseKg()}
                increaseLabel={m.home_estimator_a11y_increaseKg()}
                onDecrease={() =>
                  setKg((value) => Math.max(value - 1, service.min))
                }
                onIncrease={() => setKg((value) => Math.min(value + 1, KG_MAX))}
              />
            </Flex>

            <Flex
              mt="22px"
              pt={5}
              gap={4}
              align="flex-end"
              justify="space-between"
              borderTopWidth="1px"
              borderColor="rgba(0, 23, 31, 0.08)"
            >
              <Stack gap={0.5}>
                <Text fontSize="13px" color="site.ink-muted">
                  {m.home_estimator_total()}
                </Text>
                <Text
                  aria-live="polite"
                  whiteSpace="nowrap"
                  fontFamily="display"
                  fontVariantNumeric="tabular-nums"
                  fontSize={{ base: '32px', md: '38px' }}
                  fontWeight="extrabold"
                  lineHeight="1.1"
                  color="amber-orange.500"
                >
                  {utils.toXaf(charged * service.rate)}
                </Text>
                {kg < service.min && (
                  <Text fontSize="12.5px" color="site.ink-muted">
                    {m.services_washFold_estimate_minNote({
                      count: service.min,
                    })}
                  </Text>
                )}
              </Stack>

              <Text
                maxW="14ch"
                fontSize="12.5px"
                textAlign="right"
                color="site.ink-muted"
              >
                {m.home_estimator_freeDelivery()}
              </Text>
            </Flex>

            <SiteButton
              w="full"
              mt={5}
              px={4}
              py={4}
              fontSize="md"
              aria-haspopup="dialog"
              onClick={() => openBooking({ service: serviceId })}
            >
              {m.home_estimator_cta()}
              <Icon aria-hidden boxSize={3.5} as={icons.forward} />
            </SiteButton>
          </Box>
        </Grid>
      </Reveal>
    </SiteContainer>
  )
}

export default WashFoldEstimator
