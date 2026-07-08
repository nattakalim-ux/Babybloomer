import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../store/AppContext'
import { ONBOARDING_STEPS, type OnboardingStep } from '../data/onboardingSteps'
import type { OnboardingAnswers } from '../types'
import { BackHeader, OptionCard, PrimaryButton, StepProgress } from '../components/ui'

const NUMERIC_FIELDS: (keyof OnboardingAnswers)[] = ['daysPerWeek', 'confidence', 'fatigue', 'overallFunction']
const BOOLEAN_FIELDS: (keyof OnboardingAnswers)[] = ['hasTripod']

function coerceOut(id: keyof OnboardingAnswers, raw: string): unknown {
  if (NUMERIC_FIELDS.includes(id)) return Number(raw)
  if (BOOLEAN_FIELDS.includes(id)) return raw === 'yes'
  return raw
}

function coerceIn(id: keyof OnboardingAnswers, value: unknown): string | null {
  if (value === null || value === undefined) return null
  if (BOOLEAN_FIELDS.includes(id)) return value ? 'yes' : 'no'
  return String(value)
}

export function OnboardingQuiz() {
  const navigate = useNavigate()
  const { state, updateOnboarding } = useApp()
  const [answers, setAnswers] = useState<OnboardingAnswers>(state.patient.onboarding)
  const [stepIndex, setStepIndex] = useState(0)

  const visibleSteps = useMemo(
    () => ONBOARDING_STEPS.filter((s) => s.visible(answers)),
    [answers],
  )
  const step: OnboardingStep | undefined = visibleSteps[stepIndex]

  if (!step) {
    updateOnboarding(answers)
    navigate('/onboarding/plan-ready')
    return null
  }

  const rawValue = answers[step.id]

  function goNext(nextAnswers: OnboardingAnswers) {
    const nextVisible = ONBOARDING_STEPS.filter((s) => s.visible(nextAnswers))
    const currentPos = nextVisible.findIndex((s) => s.id === step!.id)
    updateOnboarding(nextAnswers)
    if (currentPos === nextVisible.length - 1) {
      navigate('/onboarding/plan-ready')
    } else {
      setStepIndex(currentPos + 1)
    }
  }

  function handleBack() {
    if (stepIndex === 0) {
      navigate('/auth/patient-info')
    } else {
      setStepIndex((i) => i - 1)
    }
  }

  function selectSingle(value: string) {
    const next = { ...answers, [step!.id]: coerceOut(step!.id, value) }
    setAnswers(next)
    goNext(next)
  }

  function toggleMulti(value: string) {
    const current = (rawValue as string[]) ?? []
    let next: string[]
    if (current.includes(value)) {
      next = current.filter((v) => v !== value)
    } else if (step!.maxSelect && current.length >= step!.maxSelect) {
      return
    } else {
      next = [...current, value]
    }
    setAnswers((prev) => ({ ...prev, [step!.id]: next }))
  }

  function submitMulti() {
    goNext(answers)
  }

  function setSlider(value: number) {
    setAnswers((prev) => ({ ...prev, [step!.id]: value }))
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#f7f7fb]">
      <BackHeader onBack={handleBack} />
      <StepProgress current={stepIndex + 1} total={visibleSteps.length} />

      <div className="flex-1 px-6 pt-6">
        <p className="text-xs font-bold uppercase tracking-wide text-brand-500">{step.section}</p>
        <h1 className="mt-1 text-xl font-extrabold leading-snug text-gray-900">{step.question}</h1>
        {step.helper && <p className="mt-1 text-sm text-gray-500">{step.helper}</p>}

        <div className="mt-6">
          {step.kind === 'single' && (
            <div className="space-y-2.5">
              {step.options?.map((opt) => (
                <OptionCard
                  key={opt.value}
                  label={opt.label}
                  selected={coerceIn(step.id, rawValue) === opt.value}
                  onClick={() => selectSingle(opt.value)}
                />
              ))}
            </div>
          )}

          {step.kind === 'multi' && (
            <div className="space-y-2.5">
              {step.options?.map((opt) => (
                <OptionCard
                  key={opt.value}
                  label={opt.label}
                  selected={((rawValue as string[]) ?? []).includes(opt.value)}
                  onClick={() => toggleMulti(opt.value)}
                />
              ))}
            </div>
          )}

          {step.kind === 'slider' && (
            <div className="pt-4">
              <div className="text-center text-4xl font-extrabold text-brand-600">
                {(rawValue as number) ?? step.min ?? 0}
              </div>
              <input
                type="range"
                min={step.min}
                max={step.max}
                value={(rawValue as number) ?? step.min ?? 0}
                onChange={(e) => setSlider(Number(e.target.value))}
                className="mt-4 w-full accent-brand-500"
              />
              <div className="mt-1 flex justify-between text-xs font-medium text-gray-400">
                <span>{step.minLabel}</span>
                <span>{step.maxLabel}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {(step.kind === 'multi' || step.kind === 'slider') && (
        <div className="px-6 pb-10 pt-4">
          <PrimaryButton
            disabled={step.kind === 'multi' && ((rawValue as string[]) ?? []).length === 0}
            onClick={() => (step.kind === 'slider' ? goNext(answers) : submitMulti())}
          >
            Continue
          </PrimaryButton>
        </div>
      )}
    </div>
  )
}
