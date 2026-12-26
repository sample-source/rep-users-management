import { ArrowLeftRight } from 'lucide-react'
import styled from 'styled-components'

const SummaryGrid = styled.section.attrs({ className: 'summary-grid' })``

type SummaryCardsProps = {
  withdrawalCount: number
}

export function SummaryCards({ withdrawalCount }: SummaryCardsProps) {
  return (
    <SummaryGrid aria-label="Withdrawal summary">
      <article className="summary-card"><span className="summary-icon people"><ArrowLeftRight size={18} /></span><div><span className="summary-label">TOTAL WITHDRAWALS</span><strong>{withdrawalCount}</strong><small>Across all users</small></div></article>
    </SummaryGrid>
  )
}
