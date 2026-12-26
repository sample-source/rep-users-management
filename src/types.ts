import type { Timestamp } from 'firebase/firestore'
import type {
  ACTIVE_TAB,
  PORTAL_ROLE,
  TIME_PERIOD,
  USER_APPROVAL_STATUS,
  USER_VISIBILITY,
} from './constants'

export type ActiveTab = (typeof ACTIVE_TAB)[keyof typeof ACTIVE_TAB]
export type PortalRole = (typeof PORTAL_ROLE)[keyof typeof PORTAL_ROLE]
export type UserApprovalStatus = (typeof USER_APPROVAL_STATUS)[keyof typeof USER_APPROVAL_STATUS]
export type TimePeriod = (typeof TIME_PERIOD)[keyof typeof TIME_PERIOD]
export type UserVisibility = (typeof USER_VISIBILITY)[keyof typeof USER_VISIBILITY]
export type WithdrawalStatus = 'pending' | 'approved' | 'rejected' | 'cancelled'

export type PortalProfile = {
  role: PortalRole
  displayName?: string
}

export type ManagedUserData = {
  name: string
  email?: string
  phone: string
  firstName?: string
  lastName?: string
  aadhaarNumber?: string
  aadhaarMobileNumber?: string
  personalMobileNumber?: string
  dateOfBirth?: string
  bankName?: string
  branchName?: string
  accountNumber?: string
  ifscCode?: string
  aadhaarDocumentPath?: string
  createdBy: string
  hidden: boolean
  approvalStatus?: UserApprovalStatus
  pendingWithdrawalId?: string | null
  createdAt: Timestamp | null
  updatedAt: Timestamp | null
}

export type ManagedUser = ManagedUserData & { id: string }

export type WithdrawalData = {
  userId: string
  userName: string
  ownerUid: string
  requestedBy: string
  requestedAmount: number
  approvedAmount: number | null
  commissionRate: number
  commissionAmount: number | null
  status: WithdrawalStatus
  decidedBy?: string
  decidedAt?: Timestamp | null
  cancelledBy?: string
  cancelledAt?: Timestamp | null
  createdAt: Timestamp | null
  updatedAt: Timestamp | null
}

export type Withdrawal = WithdrawalData & { id: string }
export type UserFormValues = Pick<
  ManagedUserData,
  | 'name'
  | 'phone'
  | 'firstName'
  | 'lastName'
  | 'aadhaarNumber'
  | 'aadhaarMobileNumber'
  | 'personalMobileNumber'
  | 'dateOfBirth'
  | 'bankName'
  | 'branchName'
  | 'accountNumber'
  | 'ifscCode'
> & {
  firstName: string
  lastName: string
  aadhaarNumber: string
  aadhaarMobileNumber: string
  personalMobileNumber: string
  dateOfBirth: string
  bankName: string
  branchName: string
  accountNumber: string
  ifscCode: string
  aadhaarPdfFile: File | null
}
