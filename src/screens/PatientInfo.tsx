import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../store/AppContext'
import { PrimaryButton, OptionCard } from '../components/ui'

export function PatientInfo() {
  const navigate = useNavigate()
  const { state, updatePatient } = useApp()
  const [name, setName] = useState(state.patient.name)
  const [age, setAge] = useState(state.patient.age)
  const [side, setSide] = useState(state.patient.affectedSide)

  const canContinue = name.trim().length > 0 && age.trim().length > 0 && side !== null

  function handleContinue() {
    updatePatient({ name, age, affectedSide: side })
    navigate('/onboarding')
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#f7f7fb] px-6 pt-16">
      <h1 className="text-2xl font-extrabold text-gray-900">Tell us about you</h1>
      <p className="mt-1 text-sm text-gray-500">
        This helps us tailor your rehab plan. All fields are self-reported.
      </p>

      <div className="mt-8 space-y-5">
        <div>
          <label className="text-xs font-semibold text-gray-500">Your first name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Alex"
            className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-4 py-4 text-base font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-300"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500">Age</label>
          <input
            value={age}
            onChange={(e) => setAge(e.target.value)}
            inputMode="numeric"
            placeholder="e.g. 62"
            className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-4 py-4 text-base font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-300"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500">Which side is affected?</label>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(['left', 'right', 'both'] as const).map((s) => (
              <OptionCard key={s} label={s[0].toUpperCase() + s.slice(1)} selected={side === s} onClick={() => setSide(s)} />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto pb-10 pt-8">
        <PrimaryButton disabled={!canContinue} onClick={handleContinue}>
          Continue
        </PrimaryButton>
      </div>
    </div>
  )
}
