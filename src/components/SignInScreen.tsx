import { useEffect, useState } from 'react'
import { GoogleAuthProvider, getRedirectResult, signInWithPopup, signInWithRedirect } from 'firebase/auth'
import { Cloud, UsersRound } from 'lucide-react'
import styled from 'styled-components'
import { auth } from '../firebase'
import { getErrorMessage } from '../utils'

const SignInCard = styled.section.attrs({ className: 'auth-card' })`
  width: min(390px, 100%);
`

export function SignInScreen() {
  const [error, setError] = useState('')
  const [isSigningIn, setIsSigningIn] = useState(false)

  useEffect(() => {
    if (!auth) return
    void getRedirectResult(auth).catch((redirectError: unknown) => {
      setError(getSignInErrorMessage(redirectError))
    })
  }, [])

  async function handleGoogleSignIn() {
    if (!auth) return

    setError('')
    setIsSigningIn(true)
    const provider = new GoogleAuthProvider()
    provider.setCustomParameters({ prompt: 'select_account' })
    try {
      if (window.matchMedia('(max-width: 650px)').matches) {
        await signInWithRedirect(auth, provider)
      } else {
        await signInWithPopup(auth, provider)
      }
    } catch (signInError) {
      setError(getSignInErrorMessage(signInError))
    } finally {
      setIsSigningIn(false)
    }
  }

  return (
    <main className="auth-screen">
      <SignInCard>
        <div className="brand-mark"><UsersRound size={20} /></div>
        <span className="auth-eyebrow">TEAM MANAGEMENT PORTAL</span>
        <h1>Welcome back</h1>
        <p className="auth-subtitle">Sign in to manage your people and withdrawals.</p>
        {!auth && (
          <div className="auth-notice" role="status">
            <Cloud size={17} />
            <span>Connect your Firebase project by adding the values from <code>.env.example</code> to <code>.env.local</code>.</span>
          </div>
        )}
        {error && <p className="form-error sign-in-error" role="alert">{error}</p>}
        <button type="button" className="google-sign-in" onClick={() => void handleGoogleSignIn()} disabled={!auth || isSigningIn}>
          {isSigningIn ? <span className="button-spinner" /> : <GoogleIcon />}
          <span>{isSigningIn ? 'Connecting to Google...' : 'Continue with Google'}</span>
        </button>
        <div className="auth-divider"><span>SECURE STAFF ACCESS</span></div>
        <p className="auth-footnote">Use the Google account approved for your portal role. If sign-in shows a configuration error, check that Google is enabled in Firebase Authentication.</p>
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

  return message
}

function GoogleIcon() {
  return <span className="google-g" aria-hidden="true">G</span>
}
