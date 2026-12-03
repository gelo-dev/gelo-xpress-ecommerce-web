import AboutUsSection from '../components/AboutUsComponents/aboutUs'
import StatsSection from '../components/AboutUsComponents/statisticsSection'
import MissionVisionSection from '../components/AboutUsComponents/missionVision'
import RatingsSection from '../components/AboutUsComponents/ratingsSection'

export default function AboutSection() {
    return (
        <section id="about" className="page-section space-y-10 sm:space-y-16">
            <div className="section-intro">
                <h2>Built on trust. Driven by quality.</h2>
            </div>
            <AboutUsSection />
            <StatsSection />
            <MissionVisionSection />
            <RatingsSection />
        </section>
    )
}
