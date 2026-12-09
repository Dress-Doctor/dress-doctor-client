import { createFileRoute } from '@tanstack/react-router'
import CtaSection from '#/components/site/cta-section'
import {
  localizedShareImage,
  pageHead,
  washPerKgShareImages,
} from '#/data/seo.data'
import { washFoldFaqs, washFoldSteps } from '#/data/services.data'
import { sitePaths } from '#/data/site.data'
import { m } from '#/paraglide/messages'
import FaqSection from '#/routes/-components/home/faq-section'
import StepsSection from '#/routes/-components/home/steps-section'
import WashFoldEstimator from './-components/wash-fold/wash-fold-estimator'
import WashFoldFit from './-components/wash-fold/wash-fold-fit'
import WashFoldHero from './-components/wash-fold/wash-fold-hero'
import WashFoldOptions from './-components/wash-fold/wash-fold-options'

export const Route = createFileRoute('/_site/services/wash-per-kg')({
  head: () =>
    pageHead({
      path: sitePaths.washPerKg,
      title: m.services_washFold_meta_title(),
      description: m.services_washFold_meta_description(),
      image: localizedShareImage(
        washPerKgShareImages,
        m.services_washFold_meta_ogImageAlt(),
      ),
      breadcrumbs: [
        { name: m.services_breadcrumb_home(), path: sitePaths.home },
        { name: m.site_nav_services(), path: sitePaths.services },
        { name: m.site_service_washFold_name(), path: sitePaths.washPerKg },
      ],
    }),

  component: WashPerKgPage,
})

function WashPerKgPage() {
  return (
    <>
      <WashFoldHero />
      <WashFoldOptions />
      <WashFoldFit />
      <StepsSection
        steps={washFoldSteps}
        eyebrow={m.services_washFold_steps_eyebrow()}
        title={m.services_washFold_steps_title()}
        lead={m.services_washFold_steps_lead()}
      />
      <WashFoldEstimator />
      <FaqSection
        faqs={washFoldFaqs}
        eyebrow={m.services_washFold_faq_eyebrow()}
        title={m.services_washFold_faq_title()}
      />
      <CtaSection />
    </>
  )
}
