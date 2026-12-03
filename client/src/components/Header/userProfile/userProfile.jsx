import { useEffect, useRef, useState } from 'react'
import { UserCircleIcon } from '@heroicons/react/24/outline'
import api from '../../../api/api'
import AccountForm from '../../LogInSignup/logInSection'

function clearSession() {
    for (const key of ['user', 'loggedInUser', 'token']) localStorage.removeItem(key)
}

export default function ProfileButtonSection() {
    const dialog = useRef(null)
    const [user, setUser] = useState(null)
    const [formVersion, setFormVersion] = useState(0)

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token) return

        const request = new AbortController()
        api.get('/profile', { headers: { Authorization: `Bearer ${token}` }, signal: request.signal })
            .then(({ data }) => {
                if (!request.signal.aborted && localStorage.getItem('token') === token
                    && typeof data?.full_name === 'string') setUser(data)
            })
            .catch((error) => {
                if (!request.signal.aborted && error.response?.status === 401
                    && localStorage.getItem('token') === token) clearSession()
            })

        return () => request.abort()
    }, [])

    function signOut() {
        clearSession()
        setUser(null)
        dialog.current.close()
    }

    function signIn(user) {
        setUser(user)
        dialog.current.close()
    }

    return (
        <>
            <button className="account-trigger" type="button" aria-haspopup="dialog"
                onClick={() => dialog.current.showModal()}>
                <UserCircleIcon className="size-6 shrink-0" aria-hidden="true" />
                <span>{user?.full_name || 'Account'}</span>
            </button>
            <dialog ref={dialog} className="account-dialog" aria-labelledby="account-title"
                onClose={() => setFormVersion((version) => version + 1)}>
                <form method="dialog" className="dialog-close">
                    <button type="submit" aria-label="Close account dialog">×</button>
                </form>
                {user ? (
                    <div className="store-form">
                        <h2 id="account-title">Your account</h2>
                        <p>{user.full_name}</p>
                        <button className="primary-button" type="button" onClick={signOut}>Sign out</button>
                    </div>
                ) : <AccountForm key={formVersion} onSignIn={signIn} />}
            </dialog>
        </>
    )
}
