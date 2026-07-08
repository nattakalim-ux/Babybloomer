import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { AppState, OnboardingAnswers, Patient, SessionLog, Visit } from '../types'
import { initialAppState } from '../types'

const STORAGE_KEY = 'bloom-rehab-state-v1'

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialAppState
    return { ...initialAppState, ...JSON.parse(raw) } as AppState
  } catch {
    return initialAppState
  }
}

interface AppContextValue {
  state: AppState
  updatePatient: (patch: Partial<Patient>) => void
  updateOnboarding: (patch: Partial<OnboardingAnswers>) => void
  completeOnboarding: () => void
  addSessionLog: (log: SessionLog) => void
  addVisit: (visit: Visit) => void
  resetApp: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const updatePatient = (patch: Partial<Patient>) =>
    setState((s) => ({ ...s, patient: { ...s.patient, ...patch } }))

  const updateOnboarding = (patch: Partial<OnboardingAnswers>) =>
    setState((s) => ({
      ...s,
      patient: { ...s.patient, onboarding: { ...s.patient.onboarding, ...patch } },
    }))

  const completeOnboarding = () => setState((s) => ({ ...s, onboardingComplete: true }))

  const addSessionLog = (log: SessionLog) =>
    setState((s) => ({ ...s, sessionLogs: [log, ...s.sessionLogs] }))

  const addVisit = (visit: Visit) =>
    setState((s) => ({ ...s, visits: [visit, ...s.visits] }))

  const resetApp = () => {
    localStorage.removeItem(STORAGE_KEY)
    setState(initialAppState)
  }

  return (
    <AppContext.Provider
      value={{
        state,
        updatePatient,
        updateOnboarding,
        completeOnboarding,
        addSessionLog,
        addVisit,
        resetApp,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
