import { useState, type FormEvent } from 'react'
import { ArrowLeftRight, Check, Wallet, X } from 'lucide-react'
import styled from 'styled-components'
import type { ManagedUser } from '../types'
import { getErrorMessage } from '../utils'

const Overlay = styled.div.attrs({ className: 'modal-backdrop' })``
const Modal = styled.section.attrs({ className: 'portal-modal' })``

type WithdrawalRequestModalProps = {
  user: ManagedUser
  onClose: () => void
  onSubmit: (amount: number) => Promise<void>
}

export function WithdrawalRequestModal({ user, onClose, onSubmit }: WithdrawalRequestModalProps) {
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsedAmount = Number(amount)
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError('Enter an amount greater than zero.')
      return
    }

    setError('')
    setIsSaving(true)
    try {
      await onSubmit(parsedAmount)
    } catch (submitError) {
      setError(`Couldn't submit the request: ${getErrorMessage(submitError)}`)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Overlay onMouseDown={(event) => { if (event.target === event.currentTarget && !isSaving) onClose() }}>
      <Modal role="dialog" aria-modal="true" aria-labelledby="withdrawal-modal-title">
        <div className="modal-top"><span className="modal-symbol"><ArrowLeftRight size={19} /></span><button type="button" className="modal-close" aria-label="Close form" onClick={() => !isSaving && onClose()}><X size={17} /></button><span className="modal-eyebrow">WITHDRAWAL REQUEST</span><h2 id="withdrawal-modal-title">Request for {user.name}</h2><p>The admin will review the requested amount before approval.</p></div>
        <form className="portal-form" onSubmit={(event) => void handleSubmit(event)}>
          <label className="form-field">Requested amount<input autoFocus required type="number" min="0.01" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0.00" /></label>
          <p className="commission-note"><Wallet size={15} /><span>Approved requests record a 10% user commission separately. It is not credited to a balance.</span></p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions"><button type="button" className="secondary-button" onClick={onClose} disabled={isSaving}>Cancel</button><button type="submit" className="primary-button" disabled={isSaving}>{isSaving ? <span className="button-spinner" /> : <Check size={15} />}Submit request</button></div>
        </form>
      </Modal>
    </Overlay>
  )
}
