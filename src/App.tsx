import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import { useTheme } from './hooks/useTheme'
import PrivateRoute from './components/PrivateRoute'
import Landing from './pages/Landing'
import SiteLanguage from './components/marketing/SiteLanguage'
import { SITE_LANGUAGES } from './i18n/siteLanguages'
import { INDUSTRY_LOCALE, INDUSTRY_PAGES } from './marketing/industryPages'
// in the first bundle like Landing: its ready HTML is on screen (XT-1221)
import IndustryPage from './pages/IndustryPage'
// in the first bundle like Landing: its ready HTML is on screen, a loading state would flash over it (XT-1215)
import Privacy from './pages/Privacy'
import Login from './pages/Login'
import { useAuthStore } from './store/authStore'
import NotFound from './pages/NotFound'
import { EmbedContext } from './components/public/embed'
import { RequireVisitor } from './components/visitor/VisitorUi'
import Layout from './components/Layout'
import PublicFeatureGate from './components/subscription/PublicFeatureGate'
import { LegacyRedirect, ParameterizedLegacyRedirect } from './utils/routing'
import RouteFallback from './components/RouteFallback'

// Pages load when first opened, so the first screen doesn't carry the whole CRM (W12).
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'))
const ResetPassword = lazy(() => import('./pages/ResetPassword'))
const Register = lazy(() => import('./pages/Register'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Clients = lazy(() => import('./pages/Clients'))
const ClientWorkspace = lazy(() => import('./components/clients/ClientWorkspace'))
const Visits = lazy(() => import('./pages/Visits'))
const CalendarPage = lazy(() => import('./pages/CalendarPage'))
const Schedule = lazy(() => import('./pages/Schedule'))
const Services = lazy(() => import('./pages/Services'))
const Questionnaires = lazy(() => import('./pages/Questionnaires'))
const SpecialistProfile = lazy(() => import('./pages/SpecialistProfile'))
const Employees = lazy(() => import('./pages/Employees'))
const MySalary = lazy(() => import('./pages/MySalary'))
const EmployeeSalary = lazy(() => import('./pages/EmployeeSalary'))
const PayrollRules = lazy(() => import('./pages/PayrollRules'))
const Business = lazy(() => import('./pages/Business'))
const Subscription = lazy(() => import('./pages/Subscription'))
const Inventory = lazy(() => import('./pages/Inventory'))
const Finance = lazy(() => import('./pages/Finance'))
const Tasks = lazy(() => import('./pages/Tasks'))
const Analytics = lazy(() => import('./pages/Analytics'))
const Loyalty = lazy(() => import('./pages/Loyalty'))
const Settings = lazy(() => import('./pages/Settings'))
const GoogleCalendarReturn = lazy(() => import('./pages/GoogleCalendarReturn'))
const NotificationSettings = lazy(() => import('./pages/NotificationSettings'))
const Inbox = lazy(() => import('./pages/Inbox'))
const Waitlist = lazy(() => import('./pages/Waitlist'))
const Reviews = lazy(() => import('./pages/Reviews'))
const Campaigns = lazy(() => import('./pages/Campaigns'))
const AuditLog = lazy(() => import('./pages/AuditLog'))
const PlatformStats = lazy(() => import('./pages/PlatformStats'))
const PlatformShell = lazy(() => import('./components/platform/PlatformShell'))
const ImportWizard = lazy(() => import('./components/import/ImportWizard'))
const Unsubscribe = lazy(() => import('./pages/Unsubscribe'))
const ReviewPage = lazy(() => import('./pages/ReviewPage'))
const BookingPage = lazy(() => import('./pages/booking/BookingPage'))
const ManageBookingPage = lazy(() => import('./pages/booking/ManageBooking'))
const WaitlistOfferPage = lazy(() => import('./pages/booking/WaitlistOffer'))
const QuestionnairePage = lazy(() => import('./pages/booking/Questionnaire'))
const PaymentReturn = lazy(() => import('./pages/booking/PaymentReturn'))
const SandboxCheckout = lazy(() => import('./pages/booking/PaymentReturn').then((m) => ({ default: m.SandboxCheckout })))
const GiftPurchase = lazy(() => import('./pages/booking/GiftPurchase').then((m) => ({ default: m.GiftPurchase })))
const GiftCheckout = lazy(() => import('./pages/booking/GiftPurchase').then((m) => ({ default: m.GiftCheckout })))
const GiftReturn = lazy(() => import('./pages/booking/GiftPurchase').then((m) => ({ default: m.GiftReturn })))
const PortalLogin = lazy(() => import('./pages/client/PortalLogin'))
const ClientPortal = lazy(() => import('./pages/client/Portal'))
const LegacyHistory = lazy(() => import('./pages/client/LegacyHistory'))
const VisitorVisits = lazy(() => import('./pages/visitor/VisitorVisits'))
const VisitorVisit = lazy(() => import('./pages/visitor/VisitorVisit'))
const VisitorClaim = lazy(() => import('./pages/visitor/VisitorClaim'))
const VisitorProfile = lazy(() => import('./pages/visitor/VisitorProfile'))
const VisitorWallet = lazy(() => import('./pages/visitor/VisitorWallet'))
const VisitorEmailChange = lazy(() => import('./pages/visitor/VisitorEmailChange'))
const VisitorForgotPassword = lazy(() => import('./pages/visitor/VisitorAuth').then((m) => ({ default: m.VisitorForgotPassword })))
const VisitorLogin = lazy(() => import('./pages/visitor/VisitorAuth').then((m) => ({ default: m.VisitorLogin })))
const VisitorRegister = lazy(() => import('./pages/visitor/VisitorAuth').then((m) => ({ default: m.VisitorRegister })))
const VisitorResetPassword = lazy(() => import('./pages/visitor/VisitorAuth').then((m) => ({ default: m.VisitorResetPassword })))
const VisitorSignup = lazy(() => import('./pages/visitor/VisitorAuth').then((m) => ({ default: m.VisitorSignup })))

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
      <Suspense fallback={<RouteFallback />}>
      <Routes>
        {/* one address per language of the site, / is Czech (XT-1216) */}
        {SITE_LANGUAGES.map(({ locale, path }) => (
          <Route key={path} path={path} element={<SiteLanguage key={locale} locale={locale}><Landing /></SiteLanguage>} />
        ))}
        {/* a Czech page for each field people search for (XT-1221) */}
        {INDUSTRY_PAGES.map(industry => (
          <Route key={industry.path} path={industry.path} element={<SiteLanguage key={industry.path} locale={INDUSTRY_LOCALE}><IndustryPage industry={industry} /></SiteLanguage>} />
        ))}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<PublicFeatureGate feature="email"><ForgotPassword /></PublicFeatureGate>} />
        <Route path="/reset-password" element={<PublicFeatureGate feature="email"><ResetPassword /></PublicFeatureGate>} />
        <Route path="/register" element={<Register />} />
        <Route path="/booking/:slug" element={<BookingPage />} />
        {/* the only address another site may frame (vercel.json) */}
        <Route path="/embed/booking/:slug" element={<EmbedContext.Provider value><BookingPage /></EmbedContext.Provider>} />
        <Route path="/manage" element={<ManageBookingPage />} />
        {/* the same page for the short link in an SMS: /m#<token>, the token without a name */}
        <Route path="/m" element={<ManageBookingPage />} />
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
        <Route path="/visitor/wallet" element={<RequireVisitor><VisitorWallet /></RequireVisitor>} />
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
          <Route path="tasks" element={<Tasks />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="loyalty" element={<Loyalty />} />
          <Route path="subscription" element={<Subscription />} />
          <Route path="notifications" element={<NotificationSettings />} />
          <Route path="inbox" element={<Inbox />} />
          <Route path="waitlist" element={<Waitlist />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="campaigns" element={<Campaigns />} />
          <Route path="audit" element={<AuditLog />} />
          <Route path="platform" element={<PlatformStats />} />
          <Route path="import" element={<ImportWizard />} />
          <Route path="settings" element={<Settings />} />
          <Route path="settings/google-calendar" element={<GoogleCalendarReturn />} />
        </Route>

        {/* 404 handler */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
