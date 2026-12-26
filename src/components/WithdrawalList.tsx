import { useMemo, useState } from 'react'
import { ArrowLeftRight, CalendarDays, ChevronDown, ChevronLeft, ChevronRight, UserRound } from 'lucide-react'
import styled from 'styled-components'
import { RECORDS_PAGE_SIZE } from '../constants'
import type { TimePeriod, Withdrawal } from '../types'
import { formatAmount, formatDate, matchesPeriod } from '../utils'

const Panel = styled.section.attrs({ className: 'portal-panel' })``

type WithdrawalListProps = {
  withdrawals: Withdrawal[]
  isLoading: boolean
  isAdmin: boolean
  currentUserId: string
  onReview: (withdrawal: Withdrawal) => void
  onCancel: (withdrawal: Withdrawal) => void
  onGoToUsers: () => void
}

export function WithdrawalList({ withdrawals, isLoading, isAdmin, currentUserId, onReview, onCancel, onGoToUsers }: WithdrawalListProps) {
  const [period, setPeriod] = useState<TimePeriod>('all')
  const [page, setPage] = useState(0)
  const filteredWithdrawals = useMemo(
    () => withdrawals
      .filter((withdrawal) => matchesPeriod(withdrawal.createdAt, period))
      .sort((first, second) => (second.createdAt?.toMillis() ?? 0) - (first.createdAt?.toMillis() ?? 0)),
    [period, withdrawals],
  )
  const pageCount = Math.ceil(filteredWithdrawals.length / RECORDS_PAGE_SIZE)
  const currentPage = Math.min(page, Math.max(pageCount - 1, 0))
  const pageWithdrawals = filteredWithdrawals.slice(currentPage * RECORDS_PAGE_SIZE, (currentPage + 1) * RECORDS_PAGE_SIZE)
  const firstWithdrawalNumber = filteredWithdrawals.length ? currentPage * RECORDS_PAGE_SIZE + 1 : 0
  const lastWithdrawalNumber = Math.min((currentPage + 1) * RECORDS_PAGE_SIZE, filteredWithdrawals.length)

  const withdrawalRecord = (withdrawal: Withdrawal, mobile = false) => (
    <div className={`withdrawal-record ${mobile ? 'mobile-record' : ''}`} key={withdrawal.id}>
      <div className="withdrawal-person"><span className="withdrawal-avatar"><UserRound size={15} /></span><span><strong>{withdrawal.userName}</strong><small>{formatDate(withdrawal.createdAt)}</small></span></div>
      <div className="withdrawal-requested"><span className="mobile-label">REQUESTED</span>{formatAmount(withdrawal.requestedAmount)}</div>
      <div className="withdrawal-approved"><span className="mobile-label">APPROVED</span>{formatAmount(withdrawal.approvedAmount)}</div>
      <div className="withdrawal-commission"><span className="mobile-label">USER COMMISSION · 10%</span>{formatAmount(withdrawal.commissionAmount)}</div>
      <div className={`withdrawal-status status-${withdrawal.status}`}><span />{withdrawal.status}</div>
      <div className="withdrawal-action">
        {isAdmin && withdrawal.status === 'pending' && (
          <button type="button" className="review-button" onClick={() => onReview(withdrawal)}>Review</button>
        )}
        {!isAdmin && withdrawal.status === 'pending' && withdrawal.requestedBy === currentUserId && (
          <button type="button" className="reject-button" onClick={() => onCancel(withdrawal)}>Cancel request</button>
        )}
      </div>
    </div>
  )

  const emptyState = (
    <div className="empty-records">
      <span className="empty-record-icon"><ArrowLeftRight size={20} /></span>
      <strong>No withdrawal requests yet</strong>
      <span>Requests raised for your users will appear here.</span>
      <button type="button" className="text-action" onClick={onGoToUsers}>View users</button>
    </div>
  )

  return (
    <Panel>
      <div className="panel-title-row">
        <div><h2>Withdrawal requests</h2><p>{isAdmin ? 'Approve, adjust, or reject withdrawal amounts.' : 'Track requests for users in your workspace.'}</p></div>
        <label className="period-select"><CalendarDays size={14} /><select value={period} onChange={(event) => { setPeriod(event.target.value as TimePeriod); setPage(0) }} aria-label="Filter withdrawals by date"><option value="all">All time</option><option value="today">Today</option><option value="month">This month</option></select><ChevronDown size={14} /></label>
      </div>
      <div className="records-heading withdrawal-record"><span>USER / REQUEST DATE</span><span>REQUESTED</span><span>APPROVED</span><span>USER COMMISSION · 10%</span><span>STATUS</span><span>{isAdmin ? 'ACTION' : ''}</span></div>
      <div className="desktop-records">
        {isLoading ? <div className="loading-line"><span className="loading-spinner" />Loading withdrawals...</div> : filteredWithdrawals.length ? pageWithdrawals.map((withdrawal) => withdrawalRecord(withdrawal)) : emptyState}
      </div>
      <div className="mobile-records">
        {isLoading ? <div className="loading-line"><span className="loading-spinner" />Loading withdrawals...</div> : filteredWithdrawals.length ? pageWithdrawals.map((withdrawal) => withdrawalRecord(withdrawal, true)) : emptyState}
      </div>
      <footer className="panel-footer"><span>Showing <strong>{firstWithdrawalNumber}–{lastWithdrawalNumber}</strong> of <strong>{filteredWithdrawals.length}</strong> requests</span><span>Commission is tracked for users; no balance is credited.</span><div className="pagination-controls"><button type="button" className="pagination-button" aria-label="Previous withdrawals" disabled={currentPage === 0 || isLoading} onClick={() => setPage(currentPage - 1)}><ChevronLeft size={14} /></button><span>{pageCount ? `${currentPage + 1} / ${pageCount}` : '0 / 0'}</span><button type="button" className="pagination-button" aria-label="Next withdrawals" disabled={currentPage >= pageCount - 1 || isLoading} onClick={() => setPage(currentPage + 1)}><ChevronRight size={14} /></button></div></footer>
    </Panel>
  )
}
