import { useMemo, useState } from 'react'
import {
  ArrowLeftRight,
  CalendarDays,
  ChevronDown,
  Eye,
  EyeOff,
  Plus,
  Search,
  UserRound,
  UsersRound,
} from 'lucide-react'
import styled from 'styled-components'
import type { ManagedUser, TimePeriod, UserVisibility } from '../types'
import { formatDate, getInitials, matchesPeriod } from '../utils'

const Panel = styled.section.attrs({ className: 'portal-panel' })``

type UserDirectoryProps = {
  users: ManagedUser[]
  isLoading: boolean
  isAdmin: boolean
  onCreate: () => void
  onEdit: (user: ManagedUser) => void
  onToggleVisibility: (user: ManagedUser) => void
  onRequestWithdrawal: (user: ManagedUser) => void
}

export function UserDirectory({
  users,
  isLoading,
  isAdmin,
  onCreate,
  onEdit,
  onToggleVisibility,
  onRequestWithdrawal,
}: UserDirectoryProps) {
  const [visibility, setVisibility] = useState<UserVisibility>('visible')
  const [period, setPeriod] = useState<TimePeriod>('all')
  const [search, setSearch] = useState('')
  const visibleCount = users.filter((user) => !user.hidden).length
  const hiddenCount = users.filter((user) => user.hidden).length

  const filteredUsers = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    return users
      .filter((user) => user.hidden === (visibility === 'hidden'))
      .filter((user) => matchesPeriod(user.createdAt, period))
      .filter((user) => !normalizedSearch || `${user.name} ${user.email} ${user.phone}`.toLowerCase().includes(normalizedSearch))
      .sort((first, second) => (second.createdAt?.toMillis() ?? 0) - (first.createdAt?.toMillis() ?? 0))
  }, [period, search, users, visibility])

  const userRecord = (user: ManagedUser, mobile = false) => (
    <div className={`user-record ${mobile ? 'mobile-record' : ''}`} key={user.id}>
      <div className="user-cell"><span className="user-avatar">{getInitials(user.name) || <UserRound size={16} />}</span><div className="user-record-main"><strong>{user.name}</strong><span>{user.email}</span></div></div>
      <div className="user-contact"><span className="mobile-label">PHONE</span>{user.phone || '—'}</div>
      <div className="user-joined"><span className="mobile-label">CREATED</span>{formatDate(user.createdAt)}</div>
      <div className="user-actions">
        <button type="button" title="Edit user" aria-label={`Edit ${user.name}`} onClick={() => onEdit(user)}><UserRound size={15} /></button>
        <button type="button" title={user.hidden ? 'Show user' : 'Hide user'} aria-label={`${user.hidden ? 'Show' : 'Hide'} ${user.name}`} onClick={() => onToggleVisibility(user)}>{user.hidden ? <Eye size={15} /> : <EyeOff size={15} />}</button>
        {!user.hidden && <button type="button" className="request-action" onClick={() => onRequestWithdrawal(user)}><ArrowLeftRight size={14} /><span>Withdrawal</span></button>}
      </div>
    </div>
  )

  const emptyState = (
    <div className="empty-records">
      <span className="empty-record-icon"><UsersRound size={20} /></span>
      <strong>{search ? 'No matching users' : 'No users here yet'}</strong>
      <span>{search ? 'Try a different search.' : visibility === 'hidden' ? 'Hidden users will appear here.' : 'Add a user to get started.'}</span>
      {!search && visibility === 'visible' && <button type="button" className="text-action" onClick={onCreate}><Plus size={15} />Add your first user</button>}
    </div>
  )

  return (
    <Panel>
      <div className="panel-title-row">
        <div><h2>{visibility === 'hidden' ? 'Hidden users' : 'User directory'}</h2><p>{isAdmin ? 'All workspace users, across every master.' : 'Only users created by your account are shown.'}</p></div>
        <label className="period-select"><CalendarDays size={14} /><select value={period} onChange={(event) => setPeriod(event.target.value as TimePeriod)} aria-label="Filter users by date"><option value="all">All time</option><option value="today">Today</option><option value="month">This month</option></select><ChevronDown size={14} /></label>
      </div>
      <div className="directory-toolbar">
        <div className="view-tabs" role="tablist" aria-label="User visibility">
          <button type="button" role="tab" aria-selected={visibility === 'visible'} className={visibility === 'visible' ? 'selected' : ''} onClick={() => setVisibility('visible')}>Visible <span>{visibleCount}</span></button>
          <button type="button" role="tab" aria-selected={visibility === 'hidden'} className={visibility === 'hidden' ? 'selected' : ''} onClick={() => setVisibility('hidden')}>Hidden <span>{hiddenCount}</span></button>
        </div>
        <label className="directory-search"><Search size={15} /><input type="search" placeholder="Search users..." value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search users" /></label>
      </div>
      <div className="records-heading user-record"><span>USER</span><span>PHONE</span><span>CREATED</span><span>ACTIONS</span></div>
      <div className="desktop-records">
        {isLoading ? <div className="loading-line"><span className="loading-spinner" />Loading users...</div> : filteredUsers.length ? filteredUsers.map((user) => userRecord(user)) : emptyState}
      </div>
      <div className="mobile-records">
        {isLoading ? <div className="loading-line"><span className="loading-spinner" />Loading users...</div> : filteredUsers.length ? filteredUsers.map((user) => userRecord(user, true)) : emptyState}
      </div>
      <footer className="panel-footer"><span>Showing <strong>{filteredUsers.length}</strong> {filteredUsers.length === 1 ? 'user' : 'users'}</span><span>Day and month filters use user creation date.</span></footer>
    </Panel>
  )
}
