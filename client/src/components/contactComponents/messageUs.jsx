export default function MessageUsSection({ email }) {
    function openEmail(event) {
        event.preventDefault()
        const values = new FormData(event.currentTarget)
        const subject = values.get('subject').trim() || 'Store inquiry'
        const body = `${values.get('message')}\n\nFrom: ${values.get('name')} (${values.get('email')})`
        window.location.href = `mailto:${encodeURI(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    }

    return (
        <form className="store-form contact-form" onSubmit={openEmail}>
            <h3>Write to us</h3>
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
            <label>Subject<input name="subject" /></label>
            <label>Message<textarea name="message" rows={4} required /></label>
            <button className="primary-button" type="submit">Open email draft</button>
        </form>
    )
}
