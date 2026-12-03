import { useState } from 'react'
import api from '../../api/api'

export default function AccountForm({ onSignIn }) {
    const [registering, setRegistering] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [pending, setPending] = useState(false)
    const [error, setError] = useState('')
    const [notice, setNotice] = useState('')

    async function submit(event) {
        event.preventDefault()
        if (pending) return

        const fields = new FormData(event.currentTarget)
        const email = fields.get('email').trim()
        const password = fields.get('password')
        setError('')
        setNotice('')

        if (registering && password !== fields.get('confirmPassword')) {
            setError('Passwords must match.')
            return
        }

        setPending(true)
        try {
            if (registering) {
                await api.post('/register', { full_name: fields.get('name').trim(), email, password })
                setRegistering(false)
                setShowPassword(false)
                setNotice('Account created. Sign in to continue.')
                return
            }

            const { data } = await api.post('/login', { email, password })
            if (!data?.token || !data?.user) {
                setError('The account service is unavailable. Try again later.')
                return
            }
            localStorage.setItem('token', data.token)
            localStorage.removeItem('user')
            localStorage.removeItem('loggedInUser')
            onSignIn(data.user)
        } catch (error) {
            setError(error.response?.data?.message || 'The account service is unavailable. Try again later.')
        } finally {
            setPending(false)
        }
    }

    return (
        <form key={String(registering)} className="store-form" onSubmit={submit}>
            <h2 id="account-title">{registering ? 'Create an account' : 'Sign in'}</h2>
            {registering && <label>Full name<input name="name" maxLength={100} autoComplete="name" required /></label>}
            <label>Email<input name="email" maxLength={100} type="email" autoComplete="email" required /></label>
            <label>
                Password
                <input name="password" minLength={registering ? 8 : undefined} maxLength={72} type={showPassword ? 'text' : 'password'}
                    autoComplete={registering ? 'new-password' : 'current-password'} required />
            </label>
            {registering && (
                <label>
                    Confirm password
                    <input name="confirmPassword" maxLength={72} type={showPassword ? 'text' : 'password'} autoComplete="new-password" required />
                </label>
            )}
            <label className="checkbox-label">
                <input type="checkbox" checked={showPassword} onChange={(event) => setShowPassword(event.target.checked)} />
                Show password
            </label>
            {error && <p role="alert" className="text-red-700">{error}</p>}
            {notice && <p role="status">{notice}</p>}
            <button className="primary-button" type="submit" disabled={pending}>
                {registering ? 'Create account' : 'Sign in'}
            </button>
            <button className="text-button" type="button" disabled={pending} onClick={() => {
                setRegistering(!registering)
                setShowPassword(false)
                setError('')
                setNotice('')
            }}>
                {registering ? 'Back to sign in' : 'Create an account'}
            </button>
        </form>
    )
}
