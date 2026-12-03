import MessageUsSection from '../components/contactComponents/messageUs'
import ContactInformationSection from '../components/contactComponents/contactInformation'

export default function ContactSection() {
    return (
        <section id="contact" className="page-section">
            <div className="section-intro">
                <h2>Get in touch</h2>
            </div>
            <div className="contact-grid">
                <ContactInformationSection />
                <MessageUsSection />
            </div>
        </section>
    )
}
