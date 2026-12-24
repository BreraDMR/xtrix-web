import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import { useTheme } from './hooks/useTheme'
import PrivateRoute from './components/PrivateRoute'
import Landing from './pages/Landing'
import Login from './pages/Login'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Clients from './pages/Clients'
import ClientWorkspace from './components/clients/ClientWorkspace'
import Visits from './pages/Visits'
import CalendarPage from './pages/CalendarPage'
import Schedule from './pages/Schedule'
import Services from './pages/Services'
import Questionnaires from './pages/Questionnaires'
import SpecialistProfile from './pages/SpecialistProfile'
import Employees from './pages/Employees'
import MySalary from './pages/MySalary'
import EmployeeSalary from './pages/EmployeeSalary'
import PayrollRules from './pages/PayrollRules'
import Business from './pages/Business'
import Subscription from './pages/Subscription'
import Inventory from './pages/Inventory'
import Finance from './pages/Finance'
import Analytics from './pages/Analytics'
import Loyalty from './pages/Loyalty'
import Settings from './pages/Settings'
import NotificationSettings from './pages/NotificationSettings'
import Inbox from './pages/Inbox'
import Waitlist from './pages/Waitlist'
import Campaigns from './pages/Campaigns'
import AuditLog from './pages/AuditLog'
import { useAuthStore } from './store/authStore'
import PlatformStats from './pages/PlatformStats'
import PlatformShell from './components/platform/PlatformShell'
import ImportWizard from './components/import/ImportWizard'
import Privacy from './pages/Privacy'
import Unsubscribe from './pages/Unsubscribe'
import ReviewPage from './pages/ReviewPage'
import NotFound from './pages/NotFound'
import BookingPage from './pages/booking/BookingPage'
import ManageBookingPage from './pages/booking/ManageBooking'
import WaitlistOfferPage from './pages/booking/WaitlistOffer'
import QuestionnairePage from './pages/booking/Questionnaire'
import PaymentReturn, { SandboxCheckout } from './pages/booking/PaymentReturn'
import { GiftPurchase, GiftCheckout, GiftReturn } from './pages/booking/GiftPurchase'
import PortalLogin from './pages/client/PortalLogin'
import ClientPortal from './pages/client/Portal'
import LegacyHistory from './pages/client/LegacyHistory'
import VisitorVisits from './pages/visitor/VisitorVisits'
import VisitorVisit from './pages/visitor/VisitorVisit'
import VisitorClaim from './pages/visitor/VisitorClaim'
import VisitorProfile from './pages/visitor/VisitorProfile'
import VisitorEmailChange from './pages/visitor/VisitorEmailChange'
import { RequireVisitor } from './components/visitor/VisitorUi'
import { VisitorForgotPassword, VisitorLogin, VisitorRegister, VisitorResetPassword, VisitorSignup } from './pages/visitor/VisitorAuth'
import Layout from './components/Layout'
import PublicFeatureGate from './components/subscription/PublicFeatureGate'
import { LegacyRedirect, ParameterizedLegacyRedirect } from './utils/routing'

// internal task board for the developers, loaded only on its own page
const BoardPage = lazy(() => import('./pages/board/BoardPage'))

// a platform admin has no salon: the project statistics are their whole workspace, whatever the address
function Workspace() {
  const isAdmin = useAuthStore((state) => state.user?.role === 'admin')
  return isAdmin ? <PlatformShell /> : <Layout />
}

function App() {
  useTheme()
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<PublicFeatureGate feature="email"><ForgotPassword /></PublicFeatureGate>} />
        <Route path="/reset-password" element={<PublicFeatureGate feature="email"><ResetPassword /></PublicFeatureGate>} />
        <Route path="/register" element={<Register />} />
        <Route path="/booking/:slug" element={<BookingPage />} />
        <Route path="/manage" element={<ManageBookingPage />} />
        <Route path="/waitlist/offer" element={<WaitlistOfferPage />} />
        <Route path="/questionnaire" element={<PublicFeatureGate feature="forms"><QuestionnairePage /></PublicFeatureGate>} />
        <Route path="/payment/sandbox" element={<PublicFeatureGate feature="payments"><SandboxCheckout /></PublicFeatureGate>} />
        <Route path="/payment/return" element={<PublicFeatureGate feature="payments"><PaymentReturn /></PublicFeatureGate>} />
        <Route path="/gift/:slug" element={<PublicFeatureGate feature="payments"><GiftPurchase /></PublicFeatureGate>} />
        <Route path="/gift/checkout" element={<PublicFeatureGate feature="payments"><GiftCheckout /></PublicFeatureGate>} />
        <Route path="/gift/return" element={<PublicFeatureGate feature="payments"><GiftReturn /></PublicFeatureGate>} />
        <Route path="/client" element={<PublicFeatureGate feature="email"><ClientPortal /></PublicFeatureGate>} />
        <Route path="/client/portal" element={<PublicFeatureGate feature="email"><PortalLogin /></PublicFeatureGate>} />
        <Route path="/client/history" element={<PublicFeatureGate feature="email"><LegacyHistory /></PublicFeatureGate>} />
        {/* visitor cabinet: the salon's customers, a separate login from the CRM.
            /visitor/register, /visitor/reset-password and /visitor/email-change are fixed - the API puts them in emails */}
        <Route path="/visitor" element={<Navigate to="/visitor/visits" replace />} />
        <Route path="/visitor/visits" element={<RequireVisitor><VisitorVisits /></RequireVisitor>} />
        <Route path="/visitor/visits/:visitId" element={<RequireVisitor><VisitorVisit /></RequireVisitor>} />
        <Route path="/visitor/claim" element={<VisitorClaim />} />
        <Route path="/visitor/profile" element={<RequireVisitor><VisitorProfile /></RequireVisitor>} />
        <Route path="/visitor/email-change" element={<VisitorEmailChange />} />
        <Route path="/visitor/login" element={<VisitorLogin />} />
        <Route path="/visitor/signup" element={<VisitorSignup />} />
        <Route path="/visitor/forgot-password" element={<VisitorForgotPassword />} />
        <Route path="/visitor/register" element={<VisitorRegister />} />
        <Route path="/visitor/reset-password" element={<VisitorResetPassword />} />
        <Route path="/unsubscribe" element={<Unsubscribe />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/dashboard" element={<Suspense fallback={null}><BoardPage /></Suspense>} />

        {/* Legacy CRM routes redirecting to /app/... while preserving query and hash */}
        <Route path="/clients" element={<LegacyRedirect target="/app/clients" />} />
        <Route path="/visits" element={<LegacyRedirect target="/app/visits" />} />
        <Route path="/calendar" element={<LegacyRedirect target="/app/calendar" />} />
        <Route path="/services" element={<LegacyRedirect target="/app/services" />} />
        <Route path="/profile" element={<LegacyRedirect target="/app/profile" />} />
        <Route path="/employees" element={<LegacyRedirect target="/app/employees" />} />
        <Route
          path="/employees/:id/salary"
          element={
            <ParameterizedLegacyRedirect
              targetTemplate={(params) => `/app/employees/${params.id}/salary`}
            />
          }
        />
        <Route path="/my-salary" element={<LegacyRedirect target="/app/my-salary" />} />
        <Route path="/business" element={<LegacyRedirect target="/app/business" />} />
        <Route path="/inventory" element={<LegacyRedirect target="/app/inventory" />} />
        <Route path="/finance" element={<LegacyRedirect target="/app/finance" />} />
        <Route path="/analytics" element={<LegacyRedirect target="/app/analytics" />} />
        <Route path="/loyalty" element={<LegacyRedirect target="/app/loyalty" />} />
        <Route path="/subscription" element={<LegacyRedirect target="/app/subscription" />} />
        <Route path="/settings" element={<LegacyRedirect target="/app/settings" />} />

        {/* Authenticated workspace */}
        <Route
          path="/app"
          element={
            <PrivateRoute>
              <Workspace />
            </PrivateRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="clients" element={<Clients />} />
          <Route path="clients/:clientId" element={<ClientWorkspace />} />
          <Route path="visits" element={<Visits />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="schedules" element={<Schedule />} />
          <Route path="services" element={<Services />} />
          <Route path="questionnaires" element={<Questionnaires />} />
          <Route path="profile" element={<SpecialistProfile />} />
          <Route path="employees" element={<Employees />} />
          <Route path="employees/:id/salary" element={<EmployeeSalary />} />
          <Route path="payroll-rules" element={<PayrollRules />} />
          <Route path="my-salary" element={<MySalary />} />
          <Route path="business" element={<Business />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="finance" element={<Finance />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="loyalty" element={<Loyalty />} />
          <Route path="subscription" element={<Subscription />} />
          <Route path="notifications" element={<NotificationSettings />} />
          <Route path="inbox" element={<Inbox />} />
          <Route path="waitlist" element={<Waitlist />} />
          <Route path="campaigns" element={<Campaigns />} />
          <Route path="audit" element={<AuditLog />} />
          <Route path="platform" element={<PlatformStats />} />
          <Route path="import" element={<ImportWizard />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* 404 handler */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
