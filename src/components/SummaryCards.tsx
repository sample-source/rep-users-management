import { CalendarDays, UsersRound, Wallet } from 'lucide-react'
import styled from 'styled-components'
import { formatAmount } from '../utils'

const SummaryGrid = styled.section.attrs({ className: 'summary-grid' })``

type SummaryCardsProps = {
  visibleCount: number
  hiddenCount: number
  pendingCount: number
  commissionTotal: number
}

export function SummaryCards({ visibleCount, hiddenCount, pendingCount, commissionTotal }: SummaryCardsProps) {
  return (
    <SummaryGrid aria-label="Workspace summary">
      <article className="summary-card"><span className="summary-icon people"><UsersRound size={18} /></span><div><span className="summary-label">VISIBLE USERS</span><strong>{visibleCount}</strong><small>{hiddenCount} hidden</small></div></article>
      <article className="summary-card"><span className="summary-icon pending"><CalendarDays size={18} /></span><div><span className="summary-label">PENDING WITHDRAWALS</span><strong>{pendingCount}</strong><small>Awaiting admin review</small></div></article>
      <article className="summary-card"><span className="summary-icon commission"><Wallet size={18} /></span><div><span className="summary-label">USER COMMISSION</span><strong>{formatAmount(commissionTotal)}</strong><small>10% on approved amounts · tracked</small></div></article>
    </SummaryGrid>
  )
}
