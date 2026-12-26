import { useState } from 'react'
import { Check, ShieldCheck, Wallet, X } from 'lucide-react'
import styled from 'styled-components'
import type { Withdrawal } from '../types'
import { formatAmount, getErrorMessage } from '../utils'

const commissionRate = 10
const Overlay = styled.div.attrs({ className: 'modal-backdrop' })``
const Modal = styled.section.attrs({ className: 'portal-modal' })``

type DecisionStatus = 'approved' | 'rejected'

type WithdrawalReviewModalProps = {
  withdrawal: Withdrawal
  onClose: () => void
  onDecision: (status: DecisionStatus, approvedAmount: number) => Promise<void>
}

export function WithdrawalReviewModal({ withdrawal, onClose, onDecision }: WithdrawalReviewModalProps) {
  const [amount, setAmount] = useState(String(withdrawal.approvedAmount ?? withdrawal.requestedAmount))
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const numericAmount = Number(amount)
  const previewCommission = Number.isFinite(numericAmount) && numericAmount > 0
    ? Math.round(numericAmount * commissionRate) / 100
    : null

  async function decide(status: DecisionStatus) {
    if (status === 'approved' && (!Number.isFinite(numericAmount) || numericAmount <= 0)) {
      setError('Enter an approved amount greater than zero.')
      return
    }

    setError('')
    setIsSaving(true)
    try {
      await onDecision(status, numericAmount)
    } catch (decisionError) {
      setError(`Couldn't update the request: ${getErrorMessage(decisionError)}`)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Overlay onMouseDown={(event) => { if (event.target === event.currentTarget && !isSaving) onClose() }}>
      <Modal role="dialog" aria-modal="true" aria-labelledby="review-modal-title">
        <div className="modal-top"><span className="modal-symbol"><ShieldCheck size={19} /></span><button type="button" className="modal-close" aria-label="Close review" onClick={() => !isSaving && onClose()}><X size={17} /></button><span className="modal-eyebrow">ADMIN REVIEW</span><h2 id="review-modal-title">{withdrawal.userName}’s request</h2><p>Requested amount: <strong>{formatAmount(withdrawal.requestedAmount)}</strong></p></div>
        <div className="portal-form">
          <label className="form-field">Approved amount<input autoFocus type="number" min="0.01" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} disabled={isSaving} /></label>
          <div className="commission-preview"><span>User commission · 10%</span><strong>{formatAmount(previewCommission)}</strong></div>
          <p className="commission-note"><Wallet size={15} /><span>Commission is recorded for the user against the final approved amount; no balance is changed.</span></p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions review-actions"><button type="button" className="reject-button" onClick={() => void decide('rejected')} disabled={isSaving}>{isSaving ? 'Saving...' : 'Reject request'}</button><button type="button" className="primary-button" onClick={() => void decide('approved')} disabled={isSaving}>{isSaving ? <span className="button-spinner" /> : <Check size={15} />}{withdrawal.status === 'approved' ? 'Save approval' : 'Approve amount'}</button></div>
        </div>
      </Modal>
    </Overlay>
  )
}
