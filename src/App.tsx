import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { BottomNav } from './components/BottomNav'
import { Splash } from './screens/Splash'
import { AuthPhone } from './screens/AuthPhone'
import { AuthOtp } from './screens/AuthOtp'
import { PatientInfo } from './screens/PatientInfo'
import { OnboardingQuiz } from './screens/OnboardingQuiz'
import { PlanReady } from './screens/PlanReady'
import { Home } from './screens/Home'
import { ActivityLibrary } from './screens/ActivityLibrary'
import { ActivityDetail } from './screens/ActivityDetail'
import { ActivityCompletion } from './screens/ActivityCompletion'
import { Progress } from './screens/Progress'
import { LogVisit } from './screens/LogVisit'
import { Profile } from './screens/Profile'

const TAB_ROUTES = ['/home', '/library', '/progress', '/profile']

function App() {
  const location = useLocation()
  const showNav = TAB_ROUTES.includes(location.pathname)

  return (
    <div className="app-frame flex flex-col">
      <div className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/auth/phone" element={<AuthPhone />} />
          <Route path="/auth/otp" element={<AuthOtp />} />
          <Route path="/auth/patient-info" element={<PatientInfo />} />
          <Route path="/onboarding" element={<OnboardingQuiz />} />
          <Route path="/onboarding/plan-ready" element={<PlanReady />} />
          <Route path="/home" element={<Home />} />
          <Route path="/library" element={<ActivityLibrary />} />
          <Route path="/activity/:id" element={<ActivityDetail />} />
          <Route path="/activity/:id/complete" element={<ActivityCompletion />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/progress/log-visit" element={<LogVisit />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      {showNav && <BottomNav />}
    </div>
  )
}

export default App
