import { useEffect, useState, type ReactNode } from 'react'
import { onAuthStateChanged, signOut, type User as FirebaseUser } from 'firebase/auth'
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type CollectionReference,
} from 'firebase/firestore'
import { Plus, X } from 'lucide-react'
import { AccessDenied } from './components/AccessDenied'
import { PortalHeader } from './components/PortalHeader'
import { PortalSidebar } from './components/PortalSidebar'
import { SignInScreen } from './components/SignInScreen'
import { SummaryCards } from './components/SummaryCards'
import { UserDirectory } from './components/UserDirectory'
import { UserFormModal } from './components/UserFormModal'
import { WithdrawalList } from './components/WithdrawalList'
import { WithdrawalRequestModal } from './components/WithdrawalRequestModal'
import { WithdrawalReviewModal } from './components/WithdrawalReviewModal'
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

function PageHeading({ tab, isAdmin, count, onAddUser }: { tab: ActiveTab; isAdmin: boolean; count: number; onAddUser: () => void }) {
  return (
    <section className="portal-heading">
      <div>
        <span className="section-eyebrow">{isAdmin ? 'ADMINISTRATION' : 'YOUR WORKSPACE'}</span>
        <h1>{tab === 'users' ? 'Users' : 'Withdrawals'} <span className="heading-counter">{count}</span></h1>
        <p>{tab === 'users' ? 'Manage your users and raise withdrawal requests.' : 'Review request amounts, status, and user commission.'}</p>
      </div>
      {tab === 'users' && <button type="button" className="primary-button" onClick={onAddUser}><Plus size={16} />Add user</button>}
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
        setUsers(snapshot.docs.map((userDocument) => ({ id: userDocument.id, ...userDocument.data() })))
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

  async function saveUser(values: UserFormValues) {
    if (!db || !authUser) throw new Error('Firebase is not connected.')

    const usersCollection = collection(db, 'managedUsers')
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
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    }
    setIsUserModalOpen(false)
    setEditingUser(null)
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

  async function createWithdrawal(user: ManagedUser, amount: number) {
    if (!db || !authUser) throw new Error('Firebase is not connected.')

    await addDoc(collection(db, 'withdrawals'), {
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
    setWithdrawalUser(null)
    setActiveTab('withdrawals')
  }

  async function decideWithdrawal(status: Extract<WithdrawalStatus, 'approved' | 'rejected'>, amount: number) {
    if (!db || !authUser || !reviewedWithdrawal) throw new Error('Firebase is not connected.')
    await updateDoc(doc(collection(db, 'withdrawals'), reviewedWithdrawal.id), {
      status,
      approvedAmount: status === 'approved' ? amount : null,
      commissionRate,
      commissionAmount: status === 'approved' ? Math.round(amount * commissionRate) / 100 : null,
      decidedBy: authUser.uid,
      decidedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    setReviewedWithdrawal(null)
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

  const visibleCount = users.filter((user) => !user.hidden).length
  const hiddenCount = users.filter((user) => user.hidden).length
  const pendingCount = withdrawals.filter((withdrawal) => withdrawal.status === 'pending').length
  const commissionTotal = withdrawals
    .filter((withdrawal) => withdrawal.status === 'approved')
    .reduce((total, withdrawal) => total + (withdrawal.commissionAmount ?? 0), 0)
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
        <PortalSidebar activeTab={activeTab} isAdmin={isAdmin} pendingCount={pendingCount} visibleCount={visibleCount} onTabChange={setActiveTab} />
        <main className="portal-main" id="top">
          <PortalHeader activeTab={activeTab} displayName={displayName} role={profile.role} onSignOut={() => void handleSignOut()} />
          <div className="portal-content">
            {pageError && <PageError message={pageError} onDismiss={() => setPageError('')} />}
            <PageHeading
              tab={activeTab}
              isAdmin={isAdmin}
              count={activeTab === 'users' ? users.length : withdrawals.length}
              onAddUser={() => { setEditingUser(null); setIsUserModalOpen(true) }}
            />
            <SummaryCards
              visibleCount={visibleCount}
              hiddenCount={hiddenCount}
              pendingCount={pendingCount}
              commissionTotal={commissionTotal}
            />
            {activeTab === 'users' ? (
              <UserDirectory
                users={users}
                isLoading={isUsersLoading}
                isAdmin={isAdmin}
                onCreate={() => { setEditingUser(null); setIsUserModalOpen(true) }}
                onEdit={(user) => { setEditingUser(user); setIsUserModalOpen(true) }}
                onToggleVisibility={(user) => void toggleUserVisibility(user)}
                onRequestWithdrawal={setWithdrawalUser}
              />
            ) : (
              <WithdrawalList
                withdrawals={withdrawals}
                isLoading={areWithdrawalsLoading}
                isAdmin={isAdmin}
                onReview={setReviewedWithdrawal}
                onGoToUsers={() => setActiveTab('users')}
              />
            )}
            <footer className="portal-footer"><span>People workspace</span><span><span className="footer-green-dot" />Connected to Firebase</span></footer>
          </div>
        </main>
        {isUserModalOpen && <UserFormModal user={editingUser} onClose={() => setIsUserModalOpen(false)} onSave={saveUser} />}
        {withdrawalUser && <WithdrawalRequestModal user={withdrawalUser} onClose={() => setWithdrawalUser(null)} onSubmit={(amount) => createWithdrawal(withdrawalUser, amount)} />}
        {reviewedWithdrawal && isAdmin && <WithdrawalReviewModal withdrawal={reviewedWithdrawal} onClose={() => setReviewedWithdrawal(null)} onDecision={decideWithdrawal} />}
      </div>
    )
  }

  return <><GlobalStyles />{portalContent}</>
}

export default App
