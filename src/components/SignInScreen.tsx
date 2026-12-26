import { useState } from 'react'
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { AlertTriangle, Cloud } from 'lucide-react'
import styled from 'styled-components'
import portalIllustration from '../assets/hero.png'
import { SIGN_IN_SCREEN } from '../constants'
import { auth } from '../firebase'
import { getErrorMessage } from '../utils'

const SignInCard = styled.section.attrs({ className: 'auth-card' })`
  width: min(420px, 100%);
`

export function SignInScreen() {
  const [error, setError] = useState('')
  const [isSigningIn, setIsSigningIn] = useState(false)

  async function handleGoogleSignIn() {
    if (!auth) return

    setError('')
    setIsSigningIn(true)
    const provider = new GoogleAuthProvider()
    provider.setCustomParameters({ prompt: 'select_account' })
    try {
      await signInWithPopup(auth, provider)
    } catch (signInError) {
      setError(getSignInErrorMessage(signInError))
    } finally {
      setIsSigningIn(false)
    }
  }

  return (
    <main className="auth-screen">
      <SignInCard>
        <div className="auth-illustration-wrap">
          <img className="auth-illustration" src={portalIllustration} alt="" />
        </div>
        <span className="auth-eyebrow">MEMBER ACCESS</span>
        <h1>Replenish User Portal</h1>
        <p className="auth-subtitle">Sign in securely with your approved portal account.</p>
        {!auth && (
          <div className="auth-notice" role="status">
            <Cloud size={17} />
            <span>Connect your Firebase project by adding the values from <code>.env.example</code> to <code>.env.local</code>.</span>
          </div>
        )}
        {error && <p className="form-error sign-in-error" role="alert">{error}</p>}
        <button type="button" className="google-sign-in" onClick={() => void handleGoogleSignIn()} disabled={!auth || isSigningIn}>
          {isSigningIn && <span className="button-spinner" />}
          <span>
            {isSigningIn ? 'Connecting to Google...' : (
              <>Sign in with <span className="google-word"><span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span></span></>
            )}
          </span>
        </button>
        <div className="auth-divider"><span>SECURE PORTAL ACCESS</span></div>
        <p className="auth-footnote">
          <AlertTriangle size={15} aria-hidden="true" />
          <span>
            Use the account approved for the portal role.
            <br />
            In case of issues, contact app admin.
          </span>
        </p>
      </SignInCard>
    </main>
  )
}

function getSignInErrorMessage(error: unknown) {
  const message = getErrorMessage(error)
  const errorCode = typeof error === 'object' && error !== null && 'code' in error
    ? String(error.code)
    : ''

  if (message.includes('CONFIGURATION_NOT_FOUND') || errorCode === 'auth/operation-not-allowed') {
    return 'Google sign-in is not enabled for this Firebase project. In Firebase Console, enable Google under Authentication → Sign-in method and set a support email. Confirm the web-app config belongs to that same project.'
  }

  if (errorCode === 'auth/internal-error') {
    return `${message} Check that Firebase Authentication and Google sign-in are enabled, the API key belongs to this project, and its API restrictions allow Identity Toolkit.`
  }

  if (errorCode === 'auth/unauthorized-domain') {
    return 'This site domain is not authorized for Firebase sign-in. Add it under Authentication → Settings → Authorized domains in Firebase Console.'
  }

  if (errorCode === 'auth/popup-blocked') {
    return SIGN_IN_SCREEN.POPUP_BLOCKED_ERROR
  }

  return message
}
