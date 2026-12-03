import AboutUsSection from '../components/AboutUsComponents/aboutUs'
import { lazy, Suspense } from 'react'

const StatsSection = lazy(() => import('../components/AboutUsComponents/statisticsSection'))
import MissionVisionSection from '../components/AboutUsComponents/missionVision'
import RatingsSection from '../components/AboutUsComponents/ratingsSection'

export default function AboutSection() {
    return (
        <section id="about" className="page-section space-y-10 sm:space-y-16">
            <div className="section-intro">
                <h2>Built on trust. Driven by quality.</h2>
            </div>
            <AboutUsSection />
            {import.meta.env.VITE_SHOW_SAMPLE_CONTENT === 'true' && (
                <aside aria-label="Demonstration content" className="space-y-10">
                    <p className="text-center text-sm font-semibold">Sample data for demonstration</p>
                    <Suspense fallback={<p role="status">Loading sample charts…</p>}><StatsSection /></Suspense>
                    <RatingsSection />
                </aside>
            )}
            <MissionVisionSection />
        </section>
    )
}
