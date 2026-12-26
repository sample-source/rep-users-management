import { LogOut } from 'lucide-react'
import type { ActiveTab, PortalRole } from '../types'
import { getInitials } from '../utils'

type PortalHeaderProps = {
  activeTab: ActiveTab
  displayName: string
  role: PortalRole
  onSignOut: () => void
}

export function PortalHeader({ activeTab, displayName, role, onSignOut }: PortalHeaderProps) {
  return (
    <header className="portal-topbar">
      <div className="breadcrumb"><span>Workspace</span><span>/</span><strong>{activeTab === 'users' ? 'Users' : 'Withdrawals'}</strong></div>
      <div className="topbar-user">
        <span className="role-label">{role === 'admin' ? 'ADMIN' : 'MASTER'}</span>
        <span className="connection-indicator"><span />Live</span>
        <span className="user-mini-avatar">{getInitials(displayName)}</span>
        <span className="topbar-name">{displayName}</span>
        <button type="button" className="signout-icon" aria-label="Sign out" title="Sign out" onClick={onSignOut}><LogOut size={16} /></button>
      </div>
    </header>
  )
}
