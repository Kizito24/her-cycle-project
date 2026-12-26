import { ApproachSection, FocusAreasSection, ResourcesSection } from './hcp-content'
import { CommunityEventSection } from './hcp-event'
import { SiteFooter, CommunitySection } from './hcp-footer'
import { SiteHeader } from './hcp-header'
import { HeroSection } from './hcp-hero'

export function HerCycleSite() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ApproachSection />
        <FocusAreasSection />
        <ResourcesSection />
        <CommunityEventSection />
        <CommunitySection />
      </main>
      <SiteFooter />
    </>
  )
}
