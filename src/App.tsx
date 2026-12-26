import { useEffect, useState, type ReactNode } from 'react'
import { onAuthStateChanged, signOut, type User as FirebaseUser } from 'firebase/auth'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  updateDoc,
  where,
  type CollectionReference,
} from 'firebase/firestore'
import { ArrowLeftRight, UserRoundPlus, X } from 'lucide-react'
import { AccessDenied } from './components/AccessDenied'
import { PortalHeader } from './components/PortalHeader'
import { PortalSidebar } from './components/PortalSidebar'
import { SignInScreen } from './components/SignInScreen'
import { UserDirectory } from './components/UserDirectory'
import { UserFormModal } from './components/UserFormModal'
import { WithdrawalList } from './components/WithdrawalList'
import { WithdrawalRequestModal } from './components/WithdrawalRequestModal'
import { WithdrawalReviewModal } from './components/WithdrawalReviewModal'
import { USER_APPROVAL_STATUS, USER_FORM_MODAL } from './constants'
import { auth, db } from './firebase'
import type {
  ActiveTab,
  ManagedUser,
  ManagedUserData,
  PortalProfile,
  UserFormValues,
  Withdrawal,
  WithdrawalData,
  WithdrawalStatus,
} from './types'
import { getErrorMessage, isPortalRole } from './utils'
import { GlobalStyles } from './styles'

const commissionRate = 10

function LoadingScreen() {
  return <main className="auth-screen"><div className="loading-spinner" aria-label="Loading portal" /></main>
}

function PageError({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  return (
    <div className="error-banner" role="alert">
      <span>{message}</span>
      <button type="button" aria-label="Dismiss error" onClick={onDismiss}><X size={16} /></button>
    </div>
  )
}

function getRoleLookupError(error: unknown) {
  const errorCode = typeof error === 'object' && error !== null && 'code' in error
    ? String(error.code)
    : ''

  if (errorCode === 'permission-denied') {
    return 'Firestore denied the role lookup. Deploy firestore.rules to the same Firebase project as this app, and confirm the signed-in account can read portalUsers/{its Firebase Auth UID}.'
  }

  return `Couldn't verify your portal role: ${getErrorMessage(error)}`
}

function PageHeading({
  tab,
  isAdmin,
  isLoading,
  onAddUser,
  onAddWithdrawal,
}: {
  tab: ActiveTab
  isAdmin: boolean
  isLoading: boolean
  onAddUser: () => void
  onAddWithdrawal: () => void
}) {
  return (
    <section className="portal-heading">
      <div>
        <span className="section-eyebrow">{isAdmin ? 'ADMINISTRATION' : 'YOUR WORKSPACE'}</span>
        <h1>{tab === 'users' ? 'Users' : 'Withdrawals'}</h1>
        <p>{tab === 'users' ? 'Manage your users and raise withdrawal requests.' : 'Review request amounts, status, and user commission.'}</p>
      </div>
      {tab === 'users' ? (
        <button type="button" className="primary-button user-create-button" aria-label="Add user" title="Add user" onClick={onAddUser}><UserRoundPlus size={17} /></button>
      ) : (
        <button type="button" className="primary-button withdrawal-create-button" aria-label="Add withdrawal" title="Add withdrawal" disabled={isLoading} onClick={onAddWithdrawal}><ArrowLeftRight size={16} /></button>
      )}
    </section>
  )
}

function App() {
  const [authUser, setAuthUser] = useState<FirebaseUser | null>(null)
  const [isAuthLoading, setIsAuthLoading] = useState(true)
  const [profile, setProfile] = useState<PortalProfile | null>(null)
  const [isProfileLoading, setIsProfileLoading] = useState(false)
  const [profileError, setProfileError] = useState('')
  const [pageError, setPageError] = useState('')
  const [users, setUsers] = useState<ManagedUser[]>([])
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([])
  const [isUsersLoading, setIsUsersLoading] = useState(false)
  const [areWithdrawalsLoading, setAreWithdrawalsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<ActiveTab>('users')
  const [isUserModalOpen, setIsUserModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<ManagedUser | null>(null)
  const [withdrawalUser, setWithdrawalUser] = useState<ManagedUser | null>(null)
  const [isWithdrawalModalOpen, setIsWithdrawalModalOpen] = useState(false)
  const [reviewedWithdrawal, setReviewedWithdrawal] = useState<Withdrawal | null>(null)

  useEffect(() => {
    if (!auth) {
      setIsAuthLoading(false)
      return
    }

    return onAuthStateChanged(auth, (user) => {
      setAuthUser(user)
      setProfile(null)
      setProfileError('')
      setIsAuthLoading(false)
    })
  }, [])

  useEffect(() => {
    if (!db || !authUser) {
      setProfile(null)
      setIsProfileLoading(false)
      return
    }

    setIsProfileLoading(true)
    setProfileError('')
    return onSnapshot(
      doc(db, 'portalUsers', authUser.uid),
      (snapshot) => {
        if (!snapshot.exists()) {
          setProfile(null)
          setProfileError('Your account does not have a portal role. Ask an administrator to provision your account.')
        } else {
          const data = snapshot.data()
          if (isPortalRole(data.role)) {
            setProfile({ role: data.role, displayName: typeof data.displayName === 'string' ? data.displayName : undefined })
            setProfileError('')
          } else {
            setProfile(null)
            setProfileError('Your account has an invalid portal role. Ask an administrator to update your access.')
          }
        }
        setIsProfileLoading(false)
      },
      (error) => {
        setProfileError(getRoleLookupError(error))
        setIsProfileLoading(false)
      },
    )
  }, [authUser])

  useEffect(() => {
    if (!db || !authUser || !profile) {
      setUsers([])
      setWithdrawals([])
      setIsUsersLoading(false)
      setAreWithdrawalsLoading(false)
      return
    }

    const usersCollection = collection(db, 'managedUsers') as CollectionReference<ManagedUserData>
    const usersQuery = profile.role === 'admin'
      ? usersCollection
      : query(usersCollection, where('createdBy', '==', authUser.uid))
    setIsUsersLoading(true)
    const stopUsers = onSnapshot(
      usersQuery,
      (snapshot) => {
        setUsers(snapshot.docs.map((userDocument) => {
          const user = userDocument.data()
          return {
            id: userDocument.id,
            ...user,
            approvalStatus: user.approvalStatus ?? USER_APPROVAL_STATUS.APPROVED,
          }
        }))
        setIsUsersLoading(false)
      },
      (error) => {
        setPageError(`Couldn't load users: ${getErrorMessage(error)}`)
        setIsUsersLoading(false)
      },
    )

    const withdrawalsCollection = collection(db, 'withdrawals') as CollectionReference<WithdrawalData>
    const withdrawalsQuery = profile.role === 'admin'
      ? withdrawalsCollection
      : query(withdrawalsCollection, where('ownerUid', '==', authUser.uid))
    setAreWithdrawalsLoading(true)
    const stopWithdrawals = onSnapshot(
      withdrawalsQuery,
      (snapshot) => {
        setWithdrawals(snapshot.docs.map((withdrawalDocument) => ({ id: withdrawalDocument.id, ...withdrawalDocument.data() })))
        setAreWithdrawalsLoading(false)
      },
      (error) => {
        setPageError(`Couldn't load withdrawals: ${getErrorMessage(error)}`)
        setAreWithdrawalsLoading(false)
      },
    )

    return () => {
      stopUsers()
      stopWithdrawals()
    }
  }, [authUser, profile])

  useEffect(() => {
    const firestore = db
    if (!firestore || !profile) return
    const pendingByUser = new Map<string, string>()
    withdrawals.forEach((withdrawal) => {
      if (withdrawal.status === 'pending' && !pendingByUser.has(withdrawal.userId)) {
        pendingByUser.set(withdrawal.userId, withdrawal.id)
      }
    })

    pendingByUser.forEach((withdrawalId, userId) => {
      const user = users.find((managedUser) => managedUser.id === userId)
      if (user && !user.pendingWithdrawalId) {
        void updateDoc(doc(collection(firestore, 'managedUsers'), userId), {
          pendingWithdrawalId: withdrawalId,
          updatedAt: serverTimestamp(),
        }).catch((error) => {
          setPageError(`Couldn't lock user details during a pending withdrawal: ${getErrorMessage(error)}`)
        })
      }
    })
  }, [profile, users, withdrawals])

  async function saveUser(values: UserFormValues) {
    if (!db || !authUser) throw new Error('Firebase is not connected.')
    if (editingUser && profile?.role !== 'admin') throw new Error('Only admins can edit users.')

    const usersCollection = collection(db, 'managedUsers')
    const ownerUid = editingUser?.createdBy ?? authUser.uid
    const ownerUsers = await getDocs(query(usersCollection, where('createdBy', '==', ownerUid)))
    for (const userDocument of ownerUsers.docs) {
      if (userDocument.id === editingUser?.id) continue
      const existingUser = userDocument.data()
      if (existingUser.aadhaarNumber === values.aadhaarNumber) {
        throw new Error(USER_FORM_MODAL.DUPLICATE_AADHAAR_ERROR)
      }
      if ((existingUser.personalMobileNumber ?? existingUser.phone) === values.personalMobileNumber) {
        throw new Error(USER_FORM_MODAL.DUPLICATE_PERSONAL_MOBILE_ERROR)
      }
    }

    if (editingUser) {
      await updateDoc(doc(usersCollection, editingUser.id), {
        ...values,
        updatedAt: serverTimestamp(),
      })
    } else {
      await addDoc(usersCollection, {
        ...values,
        createdBy: authUser.uid,
        hidden: false,
        approvalStatus: profile?.role === 'admin'
          ? USER_APPROVAL_STATUS.APPROVED
          : USER_APPROVAL_STATUS.PENDING,
        pendingWithdrawalId: null,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    }
  }

  async function toggleUserVisibility(user: ManagedUser) {
    if (!db) return
    setPageError('')
    try {
      await updateDoc(doc(collection(db, 'managedUsers'), user.id), {
        hidden: !user.hidden,
        updatedAt: serverTimestamp(),
      })
    } catch (error) {
      setPageError(`Couldn't ${user.hidden ? 'show' : 'hide'} ${user.name}: ${getErrorMessage(error)}`)
    }
  }

  async function approveUser(user: ManagedUser) {
    if (!db || profile?.role !== 'admin') return
    setPageError('')
    try {
      await updateDoc(doc(collection(db, 'managedUsers'), user.id), {
        approvalStatus: USER_APPROVAL_STATUS.APPROVED,
        updatedAt: serverTimestamp(),
      })
    } catch (error) {
      setPageError(`Couldn't approve ${user.name}: ${getErrorMessage(error)}`)
    }

    async function deleteUser(user: ManagedUser) {
      if (!db || profile?.role !== 'admin') return
      if (user.pendingWithdrawalId) {
        setPageError(`Couldn't delete ${user.name}: a withdrawal is still pending.`)
        return
      }
      if (!window.confirm(`Delete ${user.name}? This action cannot be undone.`)) return

      setPageError('')
      try {
        await deleteDoc(doc(collection(db, 'managedUsers'), user.id))
      } catch (error) {
        setPageError(`Couldn't delete ${user.name}: ${getErrorMessage(error)}`)
      }
    }
  }

  function openWithdrawalModal(user: ManagedUser | null = null) {
    setWithdrawalUser(user)
    setIsWithdrawalModalOpen(true)
  }

  function closeWithdrawalModal() {
    setIsWithdrawalModalOpen(false)
    setWithdrawalUser(null)
  }

  async function createWithdrawal(user: ManagedUser, amount: number) {
    if (!db || !authUser) throw new Error('Firebase is not connected.')

    const userRef = doc(collection(db, 'managedUsers'), user.id)
    const withdrawalRef = doc(collection(db, 'withdrawals'))
    await runTransaction(db, async (transaction) => {
      const currentUser = await transaction.get(userRef)
      if (!currentUser.exists()) throw new Error('User no longer exists.')
      const userData = currentUser.data()
      if (userData.hidden || userData.approvalStatus === USER_APPROVAL_STATUS.PENDING) {
        throw new Error('This user is not available for a withdrawal.')
      }
      if (userData.pendingWithdrawalId) {
        throw new Error('A withdrawal is already pending for this user.')
      }

      transaction.update(userRef, {
        pendingWithdrawalId: withdrawalRef.id,
        updatedAt: serverTimestamp(),
      })
      transaction.set(withdrawalRef, {
        userId: user.id,
        userName: user.name,
        ownerUid: user.createdBy,
        requestedBy: authUser.uid,
        requestedAmount: amount,
        approvedAmount: null,
        commissionRate,
        commissionAmount: null,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    })
    setActiveTab('withdrawals')
  }

  async function decideWithdrawal(status: Extract<WithdrawalStatus, 'approved' | 'rejected'>, amount: number) {
    if (!db || !authUser || !reviewedWithdrawal) throw new Error('Firebase is not connected.')
    const withdrawalRef = doc(collection(db, 'withdrawals'), reviewedWithdrawal.id)
    const userRef = doc(collection(db, 'managedUsers'), reviewedWithdrawal.userId)
    await runTransaction(db, async (transaction) => {
      const [currentWithdrawal, currentUser] = await Promise.all([
        transaction.get(withdrawalRef),
        transaction.get(userRef),
      ])
      if (!currentWithdrawal.exists() || !currentUser.exists()) {
        throw new Error('The withdrawal or its user no longer exists.')
      }
      if (currentWithdrawal.data().status !== 'pending') {
        throw new Error('This withdrawal has already been reviewed.')
      }
      const pendingWithdrawalId = currentUser.data().pendingWithdrawalId
      if (pendingWithdrawalId && pendingWithdrawalId !== reviewedWithdrawal.id) {
        throw new Error('The user has a different pending withdrawal.')
      }

      transaction.update(userRef, {
        pendingWithdrawalId: null,
        updatedAt: serverTimestamp(),
      })
      transaction.update(withdrawalRef, {
        status,
        approvedAmount: status === 'approved' ? amount : null,
        commissionRate,
        commissionAmount: status === 'approved' ? Math.round(amount * commissionRate) / 100 : null,
        decidedBy: authUser.uid,
        decidedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    })
    setReviewedWithdrawal(null)
  }

  async function cancelWithdrawal(withdrawal: Withdrawal) {
    if (!db || !authUser || profile?.role !== 'master') return
    const withdrawalRef = doc(collection(db, 'withdrawals'), withdrawal.id)
    const userRef = doc(collection(db, 'managedUsers'), withdrawal.userId)
    setPageError('')
    try {
      await runTransaction(db, async (transaction) => {
        const [currentWithdrawal, currentUser] = await Promise.all([
          transaction.get(withdrawalRef),
          transaction.get(userRef),
        ])
        if (!currentWithdrawal.exists() || !currentUser.exists()) {
          throw new Error('The withdrawal or its user no longer exists.')
        }
        const currentData = currentWithdrawal.data()
        if (currentData.status !== 'pending' || currentData.requestedBy !== authUser.uid) {
          throw new Error('Only your pending withdrawal requests can be cancelled.')
        }
        const pendingWithdrawalId = currentUser.data().pendingWithdrawalId
        if (pendingWithdrawalId && pendingWithdrawalId !== withdrawal.id) {
          throw new Error('The user has a different pending withdrawal.')
        }

        transaction.update(userRef, {
          pendingWithdrawalId: null,
          updatedAt: serverTimestamp(),
        })
        transaction.update(withdrawalRef, {
          status: 'cancelled',
          cancelledBy: authUser.uid,
          cancelledAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        })
      })
    } catch (error) {
      setPageError(`Couldn't cancel the withdrawal request: ${getErrorMessage(error)}`)
    }
  }

  async function handleSignOut() {
    if (!auth) return
    try {
      await signOut(auth)
      setUsers([])
      setWithdrawals([])
      setPageError('')
    } catch (error) {
      setPageError(`Couldn't sign out: ${getErrorMessage(error)}`)
    }
  }

  const visibleCount = users.filter((user) => user.approvalStatus === USER_APPROVAL_STATUS.APPROVED && !user.hidden).length
  const pendingWithdrawalUserIds = new Set(withdrawals
    .filter((withdrawal) => withdrawal.status === 'pending')
    .map((withdrawal) => withdrawal.userId))
  const eligibleWithdrawalUsers = users.filter((user) => (
    user.approvalStatus === USER_APPROVAL_STATUS.APPROVED
    && !user.hidden
    && !pendingWithdrawalUserIds.has(user.id)
  ))
  const displayName = profile?.displayName || authUser?.displayName || authUser?.email?.split('@')[0] || 'Team member'

  let portalContent: ReactNode
  if (isAuthLoading || (authUser && isProfileLoading)) {
    portalContent = <LoadingScreen />
  } else if (!authUser) {
    portalContent = <SignInScreen />
  } else if (!profile) {
    portalContent = <AccessDenied message={profileError || 'Your portal role is being checked.'} onSignOut={() => void handleSignOut()} />
  } else {
    const isAdmin = profile.role === 'admin'
    portalContent = (
      <div className="portal-shell">
        <PortalSidebar activeTab={activeTab} isAdmin={isAdmin} visibleCount={visibleCount} onTabChange={setActiveTab} />
        <main className="portal-main" id="top">
          <PortalHeader activeTab={activeTab} displayName={displayName} role={profile.role} onSignOut={() => void handleSignOut()} />
          <div className="portal-content">
            {pageError && <PageError message={pageError} onDismiss={() => setPageError('')} />}
            <PageHeading
              tab={activeTab}
              isAdmin={isAdmin}
              isLoading={isUsersLoading || areWithdrawalsLoading}
              onAddUser={() => { setEditingUser(null); setIsUserModalOpen(true) }}
              onAddWithdrawal={() => openWithdrawalModal()}
            />
            {activeTab === 'users' ? (
              <UserDirectory
                users={users}
                withdrawals={withdrawals}
                isLoading={isUsersLoading}
                isAdmin={isAdmin}
                onCreate={() => { setEditingUser(null); setIsUserModalOpen(true) }}
                onEdit={(user) => { setEditingUser(user); setIsUserModalOpen(true) }}
                onDelete={(user) => void deleteUser(user)}
                onToggleVisibility={(user) => void toggleUserVisibility(user)}
                onApproveUser={(user) => void approveUser(user)}
                onRequestWithdrawal={(user) => openWithdrawalModal(user)}
              />
            ) : (
              <WithdrawalList
                withdrawals={withdrawals}
                isLoading={areWithdrawalsLoading}
                isAdmin={isAdmin}
                currentUserId={authUser.uid}
                onReview={setReviewedWithdrawal}
                onCancel={(withdrawal) => void cancelWithdrawal(withdrawal)}
                onGoToUsers={() => setActiveTab('users')}
              />
            )}
          </div>
        </main>
        {isUserModalOpen && <UserFormModal user={editingUser} requireAdminApproval={profile.role === 'master'} onClose={() => { setIsUserModalOpen(false); setEditingUser(null) }} onSave={saveUser} />}
        {isWithdrawalModalOpen && <WithdrawalRequestModal users={eligibleWithdrawalUsers} initialUser={withdrawalUser} isLoading={isUsersLoading || areWithdrawalsLoading} onClose={closeWithdrawalModal} onSubmit={createWithdrawal} />}
        {reviewedWithdrawal && isAdmin && <WithdrawalReviewModal withdrawal={reviewedWithdrawal} onClose={() => setReviewedWithdrawal(null)} onDecision={decideWithdrawal} />}
      </div>
    )
  }

  return <><GlobalStyles />{portalContent}</>
}

export default App
