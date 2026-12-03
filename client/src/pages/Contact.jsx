import MessageUsSection from '../components/contactComponents/messageUs'
import ContactInformationSection from '../components/contactComponents/contactInformation'

export default function ContactSection() {
    const supportEmail = import.meta.env.VITE_SUPPORT_EMAIL
    return (
        <section id="contact" className="page-section">
            <div className="section-intro">
                <h2>Get in touch</h2>
            </div>
            <div className={supportEmail ? "contact-grid" : undefined}>
                <ContactInformationSection email={supportEmail} />
                {supportEmail && <MessageUsSection email={supportEmail} />}
            </div>
        </section>
    )
}
