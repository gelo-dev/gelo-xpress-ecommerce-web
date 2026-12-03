import { useRef, useState } from 'react'
import { UserCircleIcon } from '@heroicons/react/24/outline'
import AccountForm from '../../LogInSignup/logInSection'

function readUser() {
    if (!localStorage.getItem('token')) return null

    try {
        const user = JSON.parse(localStorage.getItem('user') ?? localStorage.getItem('loggedInUser'))
        return typeof user?.full_name === 'string' && user.full_name.trim() ? user : null
    } catch {
        return null
    }
}

export default function ProfileButtonSection() {
    const dialog = useRef(null)
    const [user, setUser] = useState(readUser)
    const [formVersion, setFormVersion] = useState(0)

    function signOut() {
        localStorage.removeItem('user')
        localStorage.removeItem('loggedInUser')
        localStorage.removeItem('token')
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
