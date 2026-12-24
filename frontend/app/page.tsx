import { LandingNav } from "@/components/landing/landing-nav"
import { LandingCTA, LandingDemo, LandingFAQ, LandingFeatures, LandingFooter, LandingHero, LandingPricing, LandingUseCases, LandingWorkflow } from "@/components/landing/landing-sections"
import { LandingShowcase } from "@/components/landing/landing-showcase"
import { createClient } from "@/lib/supabase/server"
import "./landing.css"

export default async function LandingPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const workspaceHref = user ? "/home" : "/auth/sign-up"

  return (
    <div className="clarity-landing">
      <a href="#landing-content" className="skip-link">Skip to main content</a>
      <LandingNav signedIn={!!user} />
      <main>
        <LandingHero workspaceHref={workspaceHref} />
        <LandingDemo />
        <LandingFeatures />
        <LandingWorkflow />
        <LandingShowcase />
        <LandingUseCases />
        <LandingPricing workspaceHref={workspaceHref} />
        <LandingFAQ />
        <LandingCTA workspaceHref={workspaceHref} />
      </main>
      <LandingFooter />
    </div>
  )
}
