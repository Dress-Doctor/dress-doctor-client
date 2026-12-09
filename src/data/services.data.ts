import { homeKgServices } from '#/data/home.data'
import { sitePaths } from '#/data/site.data'
import type {
  HomeFaqDto,
  HomeStepDto,
  SiteServiceDto,
} from '#/interfaces/site.dto'
import utils from '#/libs/utils'
import { m } from '#/paraglide/messages'

/**
 * What each service suits best, for the comparison table on the services
 * page. Keyed by the id in `siteServices`, so the two lists stay in step.
 */
export const serviceBestFor: Record<SiteServiceDto['id'], () => string> = {
  washFold: m.services_bestFor_washFold,
  perPiece: m.services_bestFor_perPiece,
  dryClean: m.services_bestFor_dryClean,
  ironing: m.services_bestFor_ironing,
  bedding: m.services_bestFor_bedding,
  shoeCare: m.services_bestFor_shoeCare,
}

/** What the wash per kg page says about the four steps. */
export const washFoldSteps: HomeStepDto[] = [
  {
    id: 'book',
    index: '01',
    accent: 'turquoise',
    title: m.services_washFold_steps_bookTitle,
    body: m.services_washFold_steps_bookBody,
  },
  {
    id: 'weigh',
    index: '02',
    accent: 'turquoise',
    title: m.services_washFold_steps_weighTitle,
    body: m.services_washFold_steps_weighBody,
  },
  {
    id: 'wash',
    index: '03',
    accent: 'turquoise',
    title: m.services_washFold_steps_washTitle,
    body: m.services_washFold_steps_washBody,
  },
  {
    id: 'deliver',
    index: '04',
    accent: 'amber',
    title: m.services_washFold_steps_deliverTitle,
    body: m.services_washFold_steps_deliverBody,
  },
]

/**
 * Clothes that do not belong in wash per kg, each with the page that does
 * suit them.
 */
export const washFoldOtherServices = [
  {
    id: 'dryClean',
    to: sitePaths.dryCleaning,
    items: m.services_washFold_fit_noDryClean,
    service: m.site_service_dryClean_name,
  },
  {
    id: 'perPiece',
    to: sitePaths.washPerPiece,
    items: m.services_washFold_fit_noPerPiece,
    service: m.site_service_perPiece_name,
  },
  {
    id: 'bedding',
    to: sitePaths.beddingAndHome,
    items: m.services_washFold_fit_noBedding,
    service: m.site_service_bedding_name,
  },
  {
    id: 'shoeCare',
    to: sitePaths.shoeCare,
    items: m.services_washFold_fit_noShoes,
    service: m.site_service_shoeCare_name,
  },
] as const

/** What we wash in the kilo service. */
export const washFoldYes = [
  m.services_washFold_fit_yes1,
  m.services_washFold_fit_yes2,
  m.services_washFold_fit_yes3,
]

/** The prices and minimums come from the same list the price check uses. */
function kgService(id: 'washFold' | 'washIron') {
  const service = homeKgServices.find((item) => item.id === id)
  if (!service) throw new Error(`Missing kilo service: ${id}`)
  return service
}

export const washFoldFaqs: HomeFaqDto[] = [
  {
    id: 'weigh',
    question: m.services_washFold_faq_weigh_q,
    answer: m.services_washFold_faq_weigh_a,
  },
  {
    id: 'cost',
    question: m.services_washFold_faq_cost_q,
    answer: () =>
      m.services_washFold_faq_cost_a({
        foldPrice: utils.toXaf(kgService('washFold').rate),
        ironPrice: utils.toXaf(kgService('washIron').rate),
      }),
  },
  {
    id: 'minimum',
    question: m.services_washFold_faq_minimum_q,
    answer: () =>
      m.services_washFold_faq_minimum_a({
        foldMin: kgService('washFold').min,
        ironMin: kgService('washIron').min,
      }),
  },
  {
    id: 'duration',
    question: m.home_faq_duration_q,
    answer: m.home_faq_duration_a,
  },
  {
    id: 'dryClean',
    question: m.services_washFold_faq_dryClean_q,
    answer: m.services_washFold_faq_dryClean_a,
  },
  {
    id: 'pay',
    question: m.services_washFold_faq_pay_q,
    answer: m.services_washFold_faq_pay_a,
  },
  {
    id: 'damage',
    question: m.home_faq_damage_q,
    answer: m.home_faq_damage_a,
  },
]
