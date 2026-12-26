import { LogOut } from 'lucide-react'
import { ACTIVE_TAB, PORTAL_HEADER, PORTAL_ROLE } from '../constants'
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
    <header className={PORTAL_HEADER.TOPBAR_CLASS}>
      <div className={PORTAL_HEADER.BREADCRUMB_CLASS}>
        <span>{PORTAL_HEADER.WORKSPACE}</span>
        <span>{PORTAL_HEADER.BREADCRUMB_SEPARATOR}</span>
        <strong>{activeTab === ACTIVE_TAB.USERS ? PORTAL_HEADER.USERS : PORTAL_HEADER.WITHDRAWALS}</strong>
      </div>
      <div className={PORTAL_HEADER.USER_CLASS}>
        <span className={PORTAL_HEADER.ROLE_CLASS}>
          {role === PORTAL_ROLE.ADMIN ? PORTAL_HEADER.ADMIN : PORTAL_HEADER.MASTER}
        </span>
        <span className={PORTAL_HEADER.AVATAR_CLASS}>{getInitials(displayName)}</span>
        <button
          type={PORTAL_HEADER.BUTTON_TYPE}
          className={PORTAL_HEADER.SIGN_OUT_CLASS}
          aria-label={PORTAL_HEADER.SIGN_OUT}
          title={PORTAL_HEADER.SIGN_OUT}
          onClick={onSignOut}
        >
          <LogOut size={16} aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
