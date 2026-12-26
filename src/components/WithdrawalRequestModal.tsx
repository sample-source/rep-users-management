import { useState, type FormEvent } from 'react'
import { ArrowLeftRight, Check, Frown, PartyPopper, Wallet, X } from 'lucide-react'
import styled from 'styled-components'
import type { ManagedUser } from '../types'
import { getErrorMessage, waitForMinimumDuration } from '../utils'

const Overlay = styled.div.attrs({ className: 'modal-backdrop' })``
const Modal = styled.section.attrs({ className: 'portal-modal' })``

type WithdrawalRequestModalProps = {
  users: ManagedUser[]
  initialUser: ManagedUser | null
  isLoading: boolean
  onClose: () => void
  onSubmit: (user: ManagedUser, amount: number) => Promise<void>
}

type SubmitResult = {
  status: 'success' | 'failure'
  title: string
  message: string
}

export function WithdrawalRequestModal({ users, initialUser, isLoading, onClose, onSubmit }: WithdrawalRequestModalProps) {
  const [selectedUserId, setSelectedUserId] = useState(initialUser?.id ?? '')
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [result, setResult] = useState<SubmitResult | null>(null)
  const selectedUser = users.find((user) => user.id === selectedUserId)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedUser) {
      setError('Select an eligible user.')
      return
    }

    const parsedAmount = Number(amount)
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError('Enter an amount greater than zero.')
      return
    }

    setError('')
    setIsSaving(true)
    const startedAt = Date.now()
    try {
      await onSubmit(selectedUser, parsedAmount)
      await waitForMinimumDuration(startedAt, 1000)
      setResult({
        status: 'success',
        title: 'Withdrawal request submitted',
        message: 'Thank you. Your request is now with the admin for review.',
      })
    } catch (submitError) {
      await waitForMinimumDuration(startedAt, 1000)
      setResult({
        status: 'failure',
        title: 'Could not submit withdrawal',
        message: `Couldn't submit the request: ${getErrorMessage(submitError)}`,
      })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Overlay onMouseDown={(event) => { if (event.target === event.currentTarget && !isSaving) onClose() }}>
      <Modal role="dialog" aria-modal="true" aria-labelledby="withdrawal-modal-title">
        {result ? (
          <div className={`save-result ${result.status}`} role={result.status === 'success' ? 'status' : 'alert'}>
            <span className="save-result-icon">{result.status === 'success' ? <PartyPopper size={30} /> : <Frown size={30} />}</span>
            <span className="modal-eyebrow">{result.status === 'success' ? 'REQUEST COMPLETE' : 'REQUEST FAILED'}</span>
            <h2 id="withdrawal-modal-title">{result.title}</h2>
            <p>{result.message}</p>
            <div className="form-actions">
              {result.status === 'failure' && <button type="button" className="secondary-button" onClick={() => setResult(null)}>Try again</button>}
              <button type="button" className="primary-button" onClick={onClose}>{result.status === 'success' ? 'Done' : 'Close'}</button>
            </div>
          </div>
        ) : (
          <>
            <div className="modal-top"><span className="modal-symbol"><ArrowLeftRight size={19} /></span><button type="button" className="modal-close" aria-label="Close form" onClick={() => !isSaving && onClose()}><X size={17} /></button><span className="modal-eyebrow">WITHDRAWAL REQUEST</span><h2 id="withdrawal-modal-title">{selectedUser ? `Request for ${selectedUser.name}` : 'New withdrawal request'}</h2><p>The admin will review the requested amount before approval.</p></div>
            <form className="portal-form" onSubmit={(event) => void handleSubmit(event)}>
              <label className="form-field">User
                <select
                  autoFocus={!initialUser}
                  required
                  value={selectedUser?.id ?? ''}
                  disabled={isLoading || users.length === 0}
                  onChange={(event) => { setSelectedUserId(event.target.value); setError('') }}
                >
                  <option value="">{isLoading ? 'Loading eligible users...' : users.length ? 'Select a user' : 'No eligible users'}</option>
                  {users.map((userOption) => <option key={userOption.id} value={userOption.id}>{userOption.name}</option>)}
                </select>
              </label>
              <label className="form-field">Requested amount<input autoFocus={Boolean(initialUser)} required type="number" min="0.01" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0.00" /></label>
              <p className="commission-note"><Wallet size={15} /><span>Approved requests record a 10% user commission separately. It is not credited to a balance.</span></p>
              {error && <p className="form-error" role="alert">{error}</p>}
              <div className="form-actions">
                <button type="button" className="secondary-button" onClick={onClose} disabled={isSaving}>Cancel</button>
                <button type="submit" className="primary-button" disabled={isSaving || isLoading || !selectedUser}>
                  {isSaving ? <><span className="button-spinner" />Submitting...</> : <><Check size={15} />Submit request</>}
                </button>
              </div>
            </form>
          </>
        )}
      </Modal>
    </Overlay>
  )
}
