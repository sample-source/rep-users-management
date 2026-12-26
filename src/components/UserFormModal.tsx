import { useState, type FormEvent } from 'react'
import { Check, UserRound, X } from 'lucide-react'
import styled from 'styled-components'
import type { ManagedUser, UserFormValues } from '../types'
import { getErrorMessage } from '../utils'

const Overlay = styled.div.attrs({ className: 'modal-backdrop' })``
const Modal = styled.section.attrs({ className: 'portal-modal' })``

type UserFormModalProps = {
  user: ManagedUser | null
  onClose: () => void
  onSave: (values: UserFormValues) => Promise<void>
}

export function UserFormModal({ user, onClose, onSave }: UserFormModalProps) {
  const [values, setValues] = useState<UserFormValues>({
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
  })
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setIsSaving(true)
    try {
      await onSave({
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        phone: values.phone.trim(),
      })
    } catch (saveError) {
      setError(`Couldn't save this person: ${getErrorMessage(saveError)}`)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Overlay onMouseDown={(event) => { if (event.target === event.currentTarget && !isSaving) onClose() }}>
      <Modal role="dialog" aria-modal="true" aria-labelledby="user-modal-title">
        <div className="modal-top"><span className="modal-symbol"><UserRound size={19} /></span><button type="button" className="modal-close" aria-label="Close form" onClick={() => !isSaving && onClose()}><X size={17} /></button><span className="modal-eyebrow">{user ? 'USER DETAILS' : 'NEW USER'}</span><h2 id="user-modal-title">{user ? 'Update user' : 'Add a user'}</h2><p>{user ? 'Edit this user’s contact details.' : 'Add someone to your workspace.'}</p></div>
        <form className="portal-form" onSubmit={(event) => void handleSubmit(event)}>
          <label className="form-field">Full name<input autoFocus required maxLength={100} value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} placeholder="e.g. Jamie Chen" /></label>
          <label className="form-field">Email address<input required type="email" maxLength={254} value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} placeholder="jamie@example.com" /></label>
          <label className="form-field">Phone number <span className="optional-label">Optional</span><input type="tel" maxLength={40} value={values.phone} onChange={(event) => setValues({ ...values, phone: event.target.value })} placeholder="+1 555 0100" /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions"><button type="button" className="secondary-button" onClick={onClose} disabled={isSaving}>Cancel</button><button type="submit" className="primary-button" disabled={isSaving}>{isSaving ? <span className="button-spinner" /> : <Check size={15} />}{user ? 'Save changes' : 'Create user'}</button></div>
        </form>
      </Modal>
    </Overlay>
  )
}
