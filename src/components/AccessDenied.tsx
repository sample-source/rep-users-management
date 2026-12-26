import { LogOut, ShieldCheck } from 'lucide-react'
import styled from 'styled-components'

const AccessCard = styled.section.attrs({ className: 'auth-card access-card' })``

type AccessDeniedProps = {
  message: string
  onSignOut: () => void
}

export function AccessDenied({ message, onSignOut }: AccessDeniedProps) {
  return (
    <main className="auth-screen">
      <AccessCard>
        <div className="brand-mark"><ShieldCheck size={20} /></div>
        <span className="auth-eyebrow">ACCOUNT ACCESS</span>
        <h1>Access not ready</h1>
        <p className="auth-subtitle">{message}</p>
        <button type="button" className="secondary-button signout-button" onClick={onSignOut}><LogOut size={15} />Sign out</button>
      </AccessCard>
    </main>
  )
}
