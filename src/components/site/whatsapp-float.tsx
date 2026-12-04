import { Icon, Link } from '@chakra-ui/react'
import icons from '#/config/icons'
import { whatsappUrl } from '#/libs/whatsapp'
import { m } from '#/paraglide/messages'

/**
 * A round WhatsApp button that stays in the corner of every page. It opens a
 * chat with the shop, with a short hello already typed.
 *
 * On phones the home page may show a full-width "Book a pickup" bar at the
 * bottom. That bar sets `data-cta-bar` on the page, and this button then moves
 * up so the two never overlap.
 */
function WhatsappFloat() {
  return (
    <Link
      href={whatsappUrl(m.site_whatsapp_message())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={m.site_a11y_whatsapp()}
      position="fixed"
      zIndex="sticky"
      right={{ base: 4, md: 6 }}
      bottom="calc(16px + env(safe-area-inset-bottom))"
      display="grid"
      placeItems="center"
      boxSize="56px"
      rounded="full"
      bg="site.whatsapp"
      color="white"
      boxShadow="0 8px 20px rgba(0, 23, 31, 0.25)"
      transitionProperty="transform, box-shadow"
      transitionDuration="moderate"
      _hover={{ transform: 'scale(1.06)', textDecoration: 'none' }}
      _focusVisible={{ outlineOffset: '3px' }}
      _motionReduce={{ transition: 'none', _hover: { transform: 'none' } }}
      css={{
        '@media (max-width: 767px)': {
          '[data-cta-bar] &': {
            transform: 'translateY(-76px)',
          },
        },
      }}
    >
      <Icon aria-hidden as={icons.whatsappBrand} boxSize={7} />
    </Link>
  )
}

export default WhatsappFloat
