import { useState, type FormEvent } from 'react'
import { Check, Frown, PartyPopper, UserRound, X } from 'lucide-react'
import styled from 'styled-components'
import { USER_FORM_MODAL } from '../constants'
import type { ManagedUser, UserFormValues } from '../types'
import { getErrorMessage, waitForMinimumDuration } from '../utils'

const Overlay = styled.div.attrs({ className: USER_FORM_MODAL.MODAL_BACKDROP_CLASS })``
const Modal = styled.section.attrs({ className: USER_FORM_MODAL.PORTAL_MODAL_CLASS })``

type SaveResult = {
  status: 'success' | 'failure'
  title: string
  message: string
}

function getLatestEligibleBirthDate() {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setFullYear(date.getFullYear() - 18)
  date.setDate(date.getDate() - 1)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function isOlderThan18(dateOfBirth: string) {
  const birthDate = new Date(`${dateOfBirth}T00:00:00`)
  const cutoffDate = new Date()
  cutoffDate.setHours(0, 0, 0, 0)
  cutoffDate.setFullYear(cutoffDate.getFullYear() - 18)
  return birthDate < cutoffDate
}

type UserFormModalProps = {
  user: ManagedUser | null
  requireAdminApproval: boolean
  onClose: () => void
  onSave: (values: UserFormValues) => Promise<void>
}

export function UserFormModal({ user, requireAdminApproval, onClose, onSave }: UserFormModalProps) {
  const legacyNameParts = (user?.name ?? USER_FORM_MODAL.EMPTY_VALUE).trim().split(/\s+/)
  const [values, setValues] = useState<UserFormValues>({
    name: user?.name ?? USER_FORM_MODAL.EMPTY_VALUE,
    phone: user?.phone ?? USER_FORM_MODAL.EMPTY_VALUE,
    firstName: user?.firstName ?? legacyNameParts[0] ?? USER_FORM_MODAL.EMPTY_VALUE,
    lastName: user?.lastName ?? legacyNameParts.slice(1).join(USER_FORM_MODAL.NAME_SEPARATOR),
    aadhaarNumber: user?.aadhaarNumber ?? USER_FORM_MODAL.EMPTY_VALUE,
    aadhaarMobileNumber: user?.aadhaarMobileNumber ?? USER_FORM_MODAL.EMPTY_VALUE,
    personalMobileNumber: user?.personalMobileNumber ?? user?.phone ?? USER_FORM_MODAL.EMPTY_VALUE,
    dateOfBirth: user?.dateOfBirth ?? USER_FORM_MODAL.EMPTY_VALUE,
    bankName: user?.bankName ?? USER_FORM_MODAL.EMPTY_VALUE,
    branchName: user?.branchName ?? USER_FORM_MODAL.EMPTY_VALUE,
    accountNumber: user?.accountNumber ?? USER_FORM_MODAL.EMPTY_VALUE,
    ifscCode: user?.ifscCode ?? USER_FORM_MODAL.EMPTY_VALUE,
  })
  const [error, setError] = useState<string>(USER_FORM_MODAL.EMPTY_VALUE)
  const [isSaving, setIsSaving] = useState(false)
  const [result, setResult] = useState<SaveResult | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(USER_FORM_MODAL.EMPTY_VALUE)
    if (!isOlderThan18(values.dateOfBirth)) {
      setError(USER_FORM_MODAL.AGE_ERROR)
      return
    }
    setIsSaving(true)
    const startedAt = Date.now()
    try {
      const firstName = values.firstName.trim()
      const lastName = values.lastName.trim()
      await onSave({
        name: [firstName, lastName].join(USER_FORM_MODAL.NAME_SEPARATOR),
        phone: values.personalMobileNumber.trim(),
        firstName,
        lastName,
        aadhaarNumber: values.aadhaarNumber.trim(),
        aadhaarMobileNumber: values.aadhaarMobileNumber.trim(),
        personalMobileNumber: values.personalMobileNumber.trim(),
        dateOfBirth: values.dateOfBirth,
        bankName: values.bankName.trim(),
        branchName: values.branchName.trim(),
        accountNumber: values.accountNumber.trim(),
        ifscCode: values.ifscCode.trim().toUpperCase(),
      })
      await waitForMinimumDuration(startedAt, 1000)
      setResult({
        status: 'success',
        title: user ? 'User updated successfully' : 'User added successfully',
        message: user ? 'Your changes are saved. Thank you for keeping the workspace up to date.' : `Thank you for adding ${firstName} ${lastName} to your team.`,
      })
    } catch (saveError) {
      await waitForMinimumDuration(startedAt, 1000)
      setResult({
        status: 'failure',
        title: 'Could not save user',
        message: `${USER_FORM_MODAL.SAVE_ERROR_PREFIX}${getErrorMessage(saveError)}`,
      })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Overlay onMouseDown={(event) => { if (event.target === event.currentTarget && !isSaving) onClose() }}>
      <Modal role={USER_FORM_MODAL.DIALOG_ROLE} aria-modal={USER_FORM_MODAL.ARIA_MODAL} aria-labelledby={USER_FORM_MODAL.MODAL_TITLE_ID}>
        {result ? (
          <div className={`save-result ${result.status}`} role={result.status === 'success' ? 'status' : USER_FORM_MODAL.ALERT_ROLE}>
            <span className="save-result-icon">{result.status === 'success' ? <PartyPopper size={30} /> : <Frown size={30} />}</span>
            <span className={USER_FORM_MODAL.MODAL_EYEBROW_CLASS}>{result.status === 'success' ? 'COMPLETE' : 'SAVE FAILED'}</span>
            <h2 id={USER_FORM_MODAL.MODAL_TITLE_ID}>{result.title}</h2>
            <p>{result.message}</p>
            <div className={USER_FORM_MODAL.FORM_ACTIONS_CLASS}>
              {result.status === 'failure' && <button type={USER_FORM_MODAL.BUTTON_TYPE} className={USER_FORM_MODAL.SECONDARY_BUTTON_CLASS} onClick={() => setResult(null)}>Try again</button>}
              <button type={USER_FORM_MODAL.BUTTON_TYPE} className={USER_FORM_MODAL.PRIMARY_BUTTON_CLASS} onClick={onClose}>{result.status === 'success' ? 'Done' : 'Close'}</button>
            </div>
          </div>
        ) : (
          <>
            <div className={USER_FORM_MODAL.MODAL_TOP_CLASS}>
              <span className={USER_FORM_MODAL.MODAL_SYMBOL_CLASS}><UserRound size={19} /></span>
              <button
                type={USER_FORM_MODAL.BUTTON_TYPE}
                className={USER_FORM_MODAL.MODAL_CLOSE_CLASS}
                aria-label={USER_FORM_MODAL.CLOSE_LABEL}
                disabled={isSaving}
                onClick={onClose}
              >
                <X size={17} aria-hidden="true" />
              </button>
              <span className={USER_FORM_MODAL.MODAL_EYEBROW_CLASS}>{user ? USER_FORM_MODAL.UPDATE_EYEBROW : USER_FORM_MODAL.CREATE_EYEBROW}</span>
              <h2 id={USER_FORM_MODAL.MODAL_TITLE_ID}>{user ? USER_FORM_MODAL.UPDATE_TITLE : USER_FORM_MODAL.CREATE_TITLE}</h2>
              <p>
                {user
                  ? USER_FORM_MODAL.UPDATE_DESCRIPTION
                  : requireAdminApproval
                    ? USER_FORM_MODAL.MASTER_CREATE_DESCRIPTION
                    : USER_FORM_MODAL.CREATE_DESCRIPTION}
              </p>
            </div>
            <form className={USER_FORM_MODAL.PORTAL_FORM_CLASS} onSubmit={(event) => void handleSubmit(event)}>
              <label className={USER_FORM_MODAL.FORM_FIELD_CLASS}>
                {USER_FORM_MODAL.FIRST_NAME_LABEL}
                <input autoFocus required maxLength={100} value={values.firstName} onChange={(event) => setValues({ ...values, firstName: event.target.value })} placeholder={USER_FORM_MODAL.FIRST_NAME_PLACEHOLDER} />
              </label>
              <label className={USER_FORM_MODAL.FORM_FIELD_CLASS}>
                {USER_FORM_MODAL.LAST_NAME_LABEL}
                <input required maxLength={100} value={values.lastName} onChange={(event) => setValues({ ...values, lastName: event.target.value })} placeholder={USER_FORM_MODAL.LAST_NAME_PLACEHOLDER} />
              </label>
              <label className={USER_FORM_MODAL.FORM_FIELD_CLASS}>
                {USER_FORM_MODAL.AADHAAR_LABEL}
                <input required type={USER_FORM_MODAL.TEXT_TYPE} inputMode={USER_FORM_MODAL.NUMERIC_INPUT_MODE} pattern={USER_FORM_MODAL.AADHAAR_PATTERN} maxLength={12} value={values.aadhaarNumber} onChange={(event) => setValues({ ...values, aadhaarNumber: event.target.value })} placeholder={USER_FORM_MODAL.AADHAAR_PLACEHOLDER} />
              </label>
              <label className={USER_FORM_MODAL.FORM_FIELD_CLASS}>
                {USER_FORM_MODAL.AADHAAR_MOBILE_LABEL}
                <input required type={USER_FORM_MODAL.TEL_TYPE} inputMode={USER_FORM_MODAL.NUMERIC_INPUT_MODE} pattern={USER_FORM_MODAL.INDIAN_MOBILE_PATTERN} maxLength={10} value={values.aadhaarMobileNumber} onChange={(event) => setValues({ ...values, aadhaarMobileNumber: event.target.value })} placeholder={USER_FORM_MODAL.INDIAN_MOBILE_PLACEHOLDER} />
              </label>
              <label className={USER_FORM_MODAL.FORM_FIELD_CLASS}>
                {USER_FORM_MODAL.PERSONAL_MOBILE_LABEL}
                <input required type={USER_FORM_MODAL.TEL_TYPE} inputMode={USER_FORM_MODAL.NUMERIC_INPUT_MODE} pattern={USER_FORM_MODAL.INDIAN_MOBILE_PATTERN} maxLength={10} value={values.personalMobileNumber} onChange={(event) => setValues({ ...values, personalMobileNumber: event.target.value })} placeholder={USER_FORM_MODAL.INDIAN_MOBILE_PLACEHOLDER} />
              </label>
              <label className={USER_FORM_MODAL.FORM_FIELD_CLASS}>
                {USER_FORM_MODAL.DATE_OF_BIRTH_LABEL}
                <input required type={USER_FORM_MODAL.DATE_TYPE} max={getLatestEligibleBirthDate()} value={values.dateOfBirth} onChange={(event) => setValues({ ...values, dateOfBirth: event.target.value })} />
              </label>
              <label className={USER_FORM_MODAL.FORM_FIELD_CLASS}>
                {USER_FORM_MODAL.BANK_NAME_LABEL}
                <input required maxLength={100} value={values.bankName} onChange={(event) => setValues({ ...values, bankName: event.target.value })} placeholder={USER_FORM_MODAL.BANK_NAME_PLACEHOLDER} />
              </label>
              <label className={USER_FORM_MODAL.FORM_FIELD_CLASS}>
                {USER_FORM_MODAL.BRANCH_NAME_LABEL}
                <input required maxLength={100} value={values.branchName} onChange={(event) => setValues({ ...values, branchName: event.target.value })} placeholder={USER_FORM_MODAL.BRANCH_NAME_PLACEHOLDER} />
              </label>
              <label className={USER_FORM_MODAL.FORM_FIELD_CLASS}>
                {USER_FORM_MODAL.ACCOUNT_NUMBER_LABEL}
                <input required type={USER_FORM_MODAL.TEXT_TYPE} inputMode={USER_FORM_MODAL.NUMERIC_INPUT_MODE} pattern={USER_FORM_MODAL.ACCOUNT_NUMBER_PATTERN} maxLength={18} value={values.accountNumber} onChange={(event) => setValues({ ...values, accountNumber: event.target.value })} placeholder={USER_FORM_MODAL.ACCOUNT_NUMBER_PLACEHOLDER} />
              </label>
              <label className={USER_FORM_MODAL.FORM_FIELD_CLASS}>
                {USER_FORM_MODAL.IFSC_LABEL}
                <input required type={USER_FORM_MODAL.TEXT_TYPE} pattern={USER_FORM_MODAL.IFSC_PATTERN} maxLength={11} value={values.ifscCode} onChange={(event) => setValues({ ...values, ifscCode: event.target.value })} placeholder={USER_FORM_MODAL.IFSC_PLACEHOLDER} />
              </label>
              {error && <p className={USER_FORM_MODAL.FORM_ERROR_CLASS} role={USER_FORM_MODAL.ALERT_ROLE}>{error}</p>}
              <div className={USER_FORM_MODAL.FORM_ACTIONS_CLASS}>
                <button type={USER_FORM_MODAL.BUTTON_TYPE} className={USER_FORM_MODAL.SECONDARY_BUTTON_CLASS} onClick={onClose} disabled={isSaving}>{USER_FORM_MODAL.CANCEL_LABEL}</button>
                <button type={USER_FORM_MODAL.SUBMIT_TYPE} className={USER_FORM_MODAL.PRIMARY_BUTTON_CLASS} disabled={isSaving}>
                  {isSaving ? <><span className={USER_FORM_MODAL.BUTTON_SPINNER_CLASS} />{user ? 'Updating...' : 'Adding...'}</> : <><Check size={15} />{user ? USER_FORM_MODAL.SAVE_LABEL : USER_FORM_MODAL.CREATE_LABEL}</>}
                </button>
              </div>
            </form>
          </>
        )}
      </Modal>
    </Overlay>
  )
}
