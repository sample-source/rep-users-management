import type { Timestamp } from 'firebase/firestore'

export type PortalRole = 'admin' | 'master'
export type TimePeriod = 'all' | 'today' | 'month'
export type UserVisibility = 'visible' | 'hidden'
export type WithdrawalStatus = 'pending' | 'approved' | 'rejected'
export type ActiveTab = 'users' | 'withdrawals'

export type PortalProfile = {
  role: PortalRole
  displayName?: string
}

export type ManagedUserData = {
  name: string
  email: string
  phone: string
  createdBy: string
  hidden: boolean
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
  createdAt: Timestamp | null
  updatedAt: Timestamp | null
}

export type Withdrawal = WithdrawalData & { id: string }
export type UserFormValues = Pick<ManagedUserData, 'name' | 'email' | 'phone'>
