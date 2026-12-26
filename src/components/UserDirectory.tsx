import { useMemo, useState } from 'react'
import {
  ArrowLeftRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Plus,
  Search,
  Trash2,
  UserRound,
  UsersRound,
} from 'lucide-react'
import styled from 'styled-components'
import {
  TIME_PERIOD,
  RECORDS_PAGE_SIZE,
  USER_APPROVAL_STATUS,
  USER_DIRECTORY,
  USER_DIRECTORY_FILTER,
  USER_VISIBILITY,
} from '../constants'
import type { ManagedUser, TimePeriod, UserVisibility, Withdrawal } from '../types'
import { formatAmount, formatDate, getInitials, matchesPeriod } from '../utils'

const Panel = styled.section.attrs({ className: USER_DIRECTORY.PANEL_CLASS })``

type UserDirectoryProps = {
  users: ManagedUser[]
  withdrawals: Withdrawal[]
  isLoading: boolean
  isAdmin: boolean
  onCreate: () => void
  onEdit: (user: ManagedUser) => void
  onDelete: (user: ManagedUser) => void
  onToggleVisibility: (user: ManagedUser) => void
  onApproveUser: (user: ManagedUser) => void
  onRequestWithdrawal: (user: ManagedUser) => void
}

type UserFilter = UserVisibility | typeof USER_DIRECTORY_FILTER.PENDING

export function UserDirectory({
  users,
  withdrawals,
  isLoading,
  isAdmin,
  onCreate,
  onEdit,
  onDelete,
  onToggleVisibility,
  onApproveUser,
  onRequestWithdrawal,
}: UserDirectoryProps) {
  const [visibility, setVisibility] = useState<UserFilter>(USER_VISIBILITY.VISIBLE)
  const [period, setPeriod] = useState<TimePeriod>(TIME_PERIOD.ALL)
  const [search, setSearch] = useState<string>(USER_DIRECTORY.EMPTY_VALUE)
  const [page, setPage] = useState(0)
  const visibleCount = users.filter((user) => user.approvalStatus === USER_APPROVAL_STATUS.APPROVED && !user.hidden).length
  const hiddenCount = users.filter((user) => user.approvalStatus === USER_APPROVAL_STATUS.APPROVED && user.hidden).length
  const pendingCount = users.filter((user) => user.approvalStatus === USER_APPROVAL_STATUS.PENDING).length
  const commissionByUserId = useMemo(() => {
    const totals = new Map<string, number>()
    withdrawals.forEach((withdrawal) => {
      if (withdrawal.status === 'approved') {
        totals.set(withdrawal.userId, (totals.get(withdrawal.userId) ?? 0) + (withdrawal.commissionAmount ?? 0))
      }
    })
    return totals
  }, [withdrawals])
  const pendingWithdrawalsByUserId = useMemo(() => {
    const totals = new Map<string, number>()
    withdrawals.forEach((withdrawal) => {
      if (withdrawal.status === 'pending') {
        totals.set(withdrawal.userId, (totals.get(withdrawal.userId) ?? 0) + 1)
      }
    })
    return totals
  }, [withdrawals])

  const filteredUsers = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    return users
      .filter((user) => visibility === USER_DIRECTORY_FILTER.PENDING
        ? user.approvalStatus === USER_APPROVAL_STATUS.PENDING
        : user.approvalStatus === USER_APPROVAL_STATUS.APPROVED && user.hidden === (visibility === USER_VISIBILITY.HIDDEN))
      .filter((user) => matchesPeriod(user.createdAt, period))
      .filter((user) => !normalizedSearch || `${user.name}${USER_DIRECTORY.SEARCH_SEPARATOR}${user.email ?? USER_DIRECTORY.EMPTY_VALUE}${USER_DIRECTORY.SEARCH_SEPARATOR}${user.phone}`.toLowerCase().includes(normalizedSearch))
      .sort((first, second) => (second.createdAt?.toMillis() ?? 0) - (first.createdAt?.toMillis() ?? 0))
  }, [period, search, users, visibility])
  const pageCount = Math.ceil(filteredUsers.length / RECORDS_PAGE_SIZE)
  const currentPage = Math.min(page, Math.max(pageCount - 1, 0))
  const pageUsers = filteredUsers.slice(currentPage * RECORDS_PAGE_SIZE, (currentPage + 1) * RECORDS_PAGE_SIZE)
  const firstUserNumber = filteredUsers.length ? currentPage * RECORDS_PAGE_SIZE + 1 : 0
  const lastUserNumber = Math.min((currentPage + 1) * RECORDS_PAGE_SIZE, filteredUsers.length)

  const userRecord = (user: ManagedUser, mobile = false) => {
    const pendingWithdrawalCount = pendingWithdrawalsByUserId.get(user.id) ?? 0
    const withdrawalPending = pendingWithdrawalCount > 0
    const masterLocked = withdrawalPending && !isAdmin

    return (
      <div className={`${USER_DIRECTORY.USER_RECORD_CLASS}${mobile ? `${USER_DIRECTORY.SEARCH_SEPARATOR}${USER_DIRECTORY.MOBILE_RECORD_CLASS}` : USER_DIRECTORY.EMPTY_VALUE}`} key={user.id}>
        <div className={USER_DIRECTORY.USER_CELL_CLASS}><span className={USER_DIRECTORY.USER_AVATAR_CLASS}>{getInitials(user.name) || <UserRound size={16} />}</span><div className={USER_DIRECTORY.USER_RECORD_MAIN_CLASS}><strong>{user.name}</strong>{user.email && <span>{user.email}</span>}</div></div>
        <div className={USER_DIRECTORY.USER_CONTACT_CLASS}><span className={USER_DIRECTORY.MOBILE_LABEL_CLASS}>{USER_DIRECTORY.PHONE_LABEL}</span>{user.phone || USER_DIRECTORY.PHONE_FALLBACK}</div>
        <div className={USER_DIRECTORY.USER_JOINED_CLASS}><span className={USER_DIRECTORY.MOBILE_LABEL_CLASS}>{USER_DIRECTORY.CREATED_LABEL}</span>{formatDate(user.createdAt)}</div>
        <div className="user-commission"><span className={USER_DIRECTORY.MOBILE_LABEL_CLASS}>COMMISSION</span>{formatAmount(commissionByUserId.get(user.id) ?? 0)}</div>
        <div className="user-pending-withdrawals"><span className={USER_DIRECTORY.MOBILE_LABEL_CLASS}>PENDING</span>{pendingWithdrawalCount}</div>
        <div className={USER_DIRECTORY.USER_ACTIONS_CLASS}>
          {isAdmin && (
            <button
              type={USER_DIRECTORY.BUTTON_TYPE}
              title={masterLocked ? USER_DIRECTORY.CANNOT_EDIT_PENDING_TITLE : USER_DIRECTORY.EDIT_USER_TITLE}
              aria-label={`${USER_DIRECTORY.EDIT_USER_ARIA_PREFIX}${user.name}`}
              disabled={masterLocked}
              onClick={() => onEdit(user)}
            ><UserRound size={15} /></button>
          )}
          {isAdmin && (
            <button
              type={USER_DIRECTORY.BUTTON_TYPE}
              title={withdrawalPending ? USER_DIRECTORY.CANNOT_DELETE_PENDING_TITLE : USER_DIRECTORY.DELETE_USER_TITLE}
              aria-label={`${USER_DIRECTORY.DELETE_USER_ARIA_PREFIX}${user.name}`}
              disabled={withdrawalPending}
              onClick={() => onDelete(user)}
            ><Trash2 size={15} /></button>
          )}
          {masterLocked && <span className={USER_DIRECTORY.APPROVAL_PENDING_CLASS}>{USER_DIRECTORY.WITHDRAWAL_PENDING}</span>}
          {user.approvalStatus === USER_APPROVAL_STATUS.PENDING ? (
            isAdmin ? (
              <button type={USER_DIRECTORY.BUTTON_TYPE} className={USER_DIRECTORY.REQUEST_ACTION_CLASS} onClick={() => onApproveUser(user)}><Check size={14} /><span>{USER_DIRECTORY.APPROVE}</span></button>
            ) : (
              <span className={USER_DIRECTORY.APPROVAL_PENDING_CLASS}>{USER_DIRECTORY.PENDING_TITLE}</span>
            )
          ) : (
            <>
              <button
                type={USER_DIRECTORY.BUTTON_TYPE}
                title={user.hidden ? USER_DIRECTORY.SHOW_USER : USER_DIRECTORY.HIDE_USER}
                aria-label={`${user.hidden ? USER_DIRECTORY.SHOW_ARIA_PREFIX : USER_DIRECTORY.HIDE_ARIA_PREFIX}${user.name}`}
                disabled={masterLocked}
                onClick={() => onToggleVisibility(user)}
              >{user.hidden ? <Eye size={15} /> : <EyeOff size={15} />}</button>
              {!user.hidden && !withdrawalPending && <button type={USER_DIRECTORY.BUTTON_TYPE} className={USER_DIRECTORY.REQUEST_ACTION_CLASS} onClick={() => onRequestWithdrawal(user)}><ArrowLeftRight size={14} /><span>{USER_DIRECTORY.WITHDRAWAL}</span></button>}
            </>
          )}
        </div>
      </div>
    )
  }

  const emptyState = (
    <div className={USER_DIRECTORY.EMPTY_RECORDS_CLASS}>
      <span className={USER_DIRECTORY.EMPTY_RECORD_ICON_CLASS}><UsersRound size={20} /></span>
      <strong>{search ? USER_DIRECTORY.NO_MATCHING_USERS : visibility === USER_DIRECTORY_FILTER.PENDING ? USER_DIRECTORY.NO_PENDING_USERS : USER_DIRECTORY.NO_USERS}</strong>
      <span>{search ? USER_DIRECTORY.SEARCH_AGAIN : visibility === USER_DIRECTORY_FILTER.PENDING ? USER_DIRECTORY.PENDING_DESCRIPTION : visibility === USER_VISIBILITY.HIDDEN ? USER_DIRECTORY.HIDDEN_DESCRIPTION : USER_DIRECTORY.ADD_USER_DESCRIPTION}</span>
      {!search && visibility === USER_VISIBILITY.VISIBLE && <button type={USER_DIRECTORY.BUTTON_TYPE} className={USER_DIRECTORY.TEXT_ACTION_CLASS} onClick={onCreate}><Plus size={15} />{USER_DIRECTORY.ADD_FIRST_USER}</button>}
    </div>
  )

  return (
    <Panel>
      <div className={USER_DIRECTORY.PANEL_TITLE_ROW_CLASS}>
        <div><h2>{visibility === USER_DIRECTORY_FILTER.PENDING ? USER_DIRECTORY.PENDING_TITLE : visibility === USER_VISIBILITY.HIDDEN ? USER_DIRECTORY.HIDDEN_TITLE : USER_DIRECTORY.DIRECTORY_TITLE}</h2><p>{isAdmin ? USER_DIRECTORY.ADMIN_DESCRIPTION : USER_DIRECTORY.MASTER_DESCRIPTION}</p></div>
        <label className={USER_DIRECTORY.PERIOD_SELECT_CLASS}><CalendarDays size={14} /><select value={period} onChange={(event) => { setPeriod(event.target.value as TimePeriod); setPage(0) }} aria-label={USER_DIRECTORY.FILTER_BY_DATE_ARIA}><option value={TIME_PERIOD.ALL}>{USER_DIRECTORY.ALL_TIME}</option><option value={TIME_PERIOD.TODAY}>{USER_DIRECTORY.TODAY}</option><option value={TIME_PERIOD.MONTH}>{USER_DIRECTORY.THIS_MONTH}</option></select><ChevronDown size={14} /></label>
      </div>
      <div className={USER_DIRECTORY.DIRECTORY_TOOLBAR_CLASS}>
        <div className={USER_DIRECTORY.VIEW_TABS_CLASS} role={USER_DIRECTORY.TABLIST_ROLE} aria-label={USER_DIRECTORY.VISIBILITY_ARIA}>
          <button type={USER_DIRECTORY.BUTTON_TYPE} role={USER_DIRECTORY.TAB_ROLE} aria-selected={visibility === USER_VISIBILITY.VISIBLE} className={visibility === USER_VISIBILITY.VISIBLE ? USER_DIRECTORY.SELECTED_CLASS : USER_DIRECTORY.EMPTY_VALUE} onClick={() => { setVisibility(USER_VISIBILITY.VISIBLE); setPage(0) }}>{USER_DIRECTORY.VISIBLE}<span>{visibleCount}</span></button>
          <button type={USER_DIRECTORY.BUTTON_TYPE} role={USER_DIRECTORY.TAB_ROLE} aria-selected={visibility === USER_VISIBILITY.HIDDEN} className={visibility === USER_VISIBILITY.HIDDEN ? USER_DIRECTORY.SELECTED_CLASS : USER_DIRECTORY.EMPTY_VALUE} onClick={() => { setVisibility(USER_VISIBILITY.HIDDEN); setPage(0) }}>{USER_DIRECTORY.HIDDEN}<span>{hiddenCount}</span></button>
          <button type={USER_DIRECTORY.BUTTON_TYPE} role={USER_DIRECTORY.TAB_ROLE} aria-selected={visibility === USER_DIRECTORY_FILTER.PENDING} className={visibility === USER_DIRECTORY_FILTER.PENDING ? USER_DIRECTORY.SELECTED_CLASS : USER_DIRECTORY.EMPTY_VALUE} onClick={() => { setVisibility(USER_DIRECTORY_FILTER.PENDING); setPage(0) }}>{USER_DIRECTORY.PENDING}<span>{pendingCount}</span></button>
        </div>
        <label className={USER_DIRECTORY.DIRECTORY_SEARCH_CLASS}><Search size={15} /><input type={USER_DIRECTORY.SEARCH_TYPE} placeholder={USER_DIRECTORY.SEARCH_PLACEHOLDER} value={search} onChange={(event) => { setSearch(event.target.value); setPage(0) }} aria-label={USER_DIRECTORY.SEARCH_ARIA} /></label>
      </div>
      <div className={`${USER_DIRECTORY.RECORDS_HEADING_CLASS}${USER_DIRECTORY.SEARCH_SEPARATOR}${USER_DIRECTORY.USER_RECORD_CLASS}`}><span>{USER_DIRECTORY.USER_COLUMN}</span><span>{USER_DIRECTORY.PHONE_COLUMN}</span><span>{USER_DIRECTORY.CREATED_COLUMN}</span><span>COMMISSION</span><span>PENDING</span><span>{USER_DIRECTORY.ACTIONS_COLUMN}</span></div>
      <div className={USER_DIRECTORY.DESKTOP_RECORDS_CLASS}>
        {isLoading ? <div className={USER_DIRECTORY.LOADING_LINE_CLASS}><span className={USER_DIRECTORY.LOADING_SPINNER_CLASS} />{USER_DIRECTORY.LOADING_USERS}</div> : filteredUsers.length ? pageUsers.map((user) => userRecord(user)) : emptyState}
      </div>
      <div className={USER_DIRECTORY.MOBILE_RECORDS_CLASS}>
        {isLoading ? <div className={USER_DIRECTORY.LOADING_LINE_CLASS}><span className={USER_DIRECTORY.LOADING_SPINNER_CLASS} />{USER_DIRECTORY.LOADING_USERS}</div> : filteredUsers.length ? pageUsers.map((user) => userRecord(user, true)) : emptyState}
      </div>
      <footer className={USER_DIRECTORY.PANEL_FOOTER_CLASS}><span>{USER_DIRECTORY.SHOWING} <strong>{firstUserNumber}–{lastUserNumber}</strong> of <strong>{filteredUsers.length}</strong> {filteredUsers.length === 1 ? USER_DIRECTORY.USER_SINGULAR : USER_DIRECTORY.USER_PLURAL}</span><span>{USER_DIRECTORY.DATE_FILTER_NOTE}</span><div className="pagination-controls"><button type="button" className="pagination-button" aria-label="Previous users" disabled={currentPage === 0 || isLoading} onClick={() => setPage(currentPage - 1)}><ChevronLeft size={14} /></button><span>{pageCount ? `${currentPage + 1} / ${pageCount}` : '0 / 0'}</span><button type="button" className="pagination-button" aria-label="Next users" disabled={currentPage >= pageCount - 1 || isLoading} onClick={() => setPage(currentPage + 1)}><ChevronRight size={14} /></button></div></footer>
      <div className="list-total-box"><span>Total users</span><strong>{users.length}</strong></div>
    </Panel>
  )
}
