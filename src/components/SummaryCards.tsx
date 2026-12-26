import { UsersRound } from 'lucide-react'
import styled from 'styled-components'

const SummaryGrid = styled.section.attrs({ className: 'summary-grid' })``

type SummaryCardsProps = {
  visibleCount: number
  hiddenCount: number
}

export function SummaryCards({ visibleCount, hiddenCount }: SummaryCardsProps) {
  return (
    <SummaryGrid aria-label="Workspace summary">
      <article className="summary-card"><span className="summary-icon people"><UsersRound size={18} /></span><div><span className="summary-label">VISIBLE USERS</span><strong>{visibleCount}</strong><small>{hiddenCount} hidden</small></div></article>
    </SummaryGrid>
  )
}
