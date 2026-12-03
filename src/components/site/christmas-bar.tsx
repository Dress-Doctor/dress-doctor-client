import { Box, Text } from '@chakra-ui/react'
import SiteContainer from '#/components/site/site-container'
import { m } from '#/paraglide/messages'

/**
 * The red and green strip at the very top of the page, shown only at Christmas.
 * It is a greeting, not an offer, so it has no button.
 */
function ChristmasBar() {
  return (
    <Box
      role="region"
      aria-label={m.site_a11y_christmasGreeting()}
      py={2}
      color="white"
      bg="#B91C1C"
      borderBottomWidth="3px"
      borderColor="#15803D"
    >
      <SiteContainer>
        <Text
          textAlign="center"
          fontSize={{ base: '13px', md: '14px' }}
          fontWeight="semibold"
          textWrap="balance"
        >
          <span aria-hidden>🎄 </span>
          {m.site_christmas_message()}
          <span aria-hidden> 🎅</span>
        </Text>
      </SiteContainer>
    </Box>
  )
}

export default ChristmasBar
