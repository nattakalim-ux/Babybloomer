import { Sprout } from 'lucide-react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../store/AppContext'
import { PrimaryButton } from '../components/ui'

export function Splash() {
  const navigate = useNavigate()
  const { state } = useApp()

  useEffect(() => {
    if (state.onboardingComplete) {
      const t = setTimeout(() => navigate('/home'), 600)
      return () => clearTimeout(t)
    }
  }, [state.onboardingComplete, navigate])

  return (
    <div className="gradient-splash flex min-h-dvh flex-col items-center justify-center px-8 text-center text-white">
      <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white shadow-lg">
        <Sprout size={44} className="text-brand-500" strokeWidth={2.2} />
      </div>
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight">Bloom Rehab</h1>
      <p className="mt-2 text-sm font-medium text-white/85">
        Small steps, tracked every day, toward getting your movement back.
      </p>
      {!state.onboardingComplete && (
        <div className="mt-10 w-full max-w-xs">
          <PrimaryButton variant="inverted" onClick={() => navigate('/auth/phone')}>
            Get Started
          </PrimaryButton>
        </div>
      )}
    </div>
  )
}
