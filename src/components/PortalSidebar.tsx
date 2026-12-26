import { ArrowLeftRight, ShieldCheck, UsersRound } from 'lucide-react'
import styled from 'styled-components'
import type { ActiveTab } from '../types'

const Sidebar = styled.aside.attrs({ className: 'portal-sidebar' })``

type PortalSidebarProps = {
  activeTab: ActiveTab
  isAdmin: boolean
  pendingCount: number
  visibleCount: number
  onTabChange: (tab: ActiveTab) => void
}

export function PortalSidebar({
  activeTab,
  isAdmin,
  pendingCount,
  visibleCount,
  onTabChange,
}: PortalSidebarProps) {
  return (
    <Sidebar>
      <a className="portal-brand" href="#top"><span className="brand-mark"><UsersRound size={17} /></span><span>people<span className="brand-period">.</span></span></a>
      <div className="portal-workspace"><span className="workspace-monogram">PW</span><span><strong>People workspace</strong><small>{isAdmin ? 'Admin portal' : 'Master portal'}</small></span></div>
      <span className="nav-caption">MANAGEMENT</span>
      <nav className="portal-nav" aria-label="Portal navigation">
        <button type="button" className={activeTab === 'users' ? 'active' : ''} aria-current={activeTab === 'users' ? 'page' : undefined} onClick={() => onTabChange('users')}><UsersRound size={17} />Users<span className="nav-number">{visibleCount}</span></button>
        <button type="button" className={activeTab === 'withdrawals' ? 'active' : ''} aria-current={activeTab === 'withdrawals' ? 'page' : undefined} onClick={() => onTabChange('withdrawals')}><ArrowLeftRight size={17} />Withdrawals{pendingCount > 0 && <span className="nav-number pending-number">{pendingCount}</span>}</button>
      </nav>
      <div className="sidebar-security"><ShieldCheck size={15} /><span>Role-protected<br />Firebase workspace</span></div>
    </Sidebar>
  )
}
