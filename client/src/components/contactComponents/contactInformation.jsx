export default function ContactInfoSection({ email }) {
    const phone = import.meta.env.VITE_SUPPORT_PHONE
    return (
        <div className="contact-details space-y-4">
            <h3 className="text-xl font-semibold">GeloXpress support</h3>
            {email || phone ? (
                <>
                    <p className="text-slate-600">Contact us for product questions and store inquiries.</p>
                    {email && <p><a className="text-orange-800 wrap-anywhere underline" href={`mailto:${email}`}>{email}</a></p>}
                    {phone && <p><a className="text-orange-800 underline" href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a></p>}
                </>
            ) : <p className="text-slate-600">Support contact details are currently unavailable.</p>}
        </div>
    )
}
