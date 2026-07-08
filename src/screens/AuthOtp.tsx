import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PrimaryButton } from '../components/ui'

export function AuthOtp() {
  const navigate = useNavigate()
  const [digits, setDigits] = useState(['', '', '', ''])

  function setDigit(i: number, value: string) {
    if (!/^[0-9]?$/.test(value)) return
    const next = [...digits]
    next[i] = value
    setDigits(next)
    const el = document.getElementById(`otp-${i + 1}`)
    if (value && el) el.focus()
  }

  const complete = digits.every((d) => d.length === 1)

  return (
    <div className="gradient-splash flex min-h-dvh flex-col px-6 pt-16 text-white">
      <h1 className="text-2xl font-extrabold">Verify your number</h1>
      <p className="mt-1 text-sm text-white/85">
        We sent a 4-digit code by SMS. This is a prototype — any code works.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        {digits.map((d, i) => (
          <input
            key={i}
            id={`otp-${i}`}
            value={d}
            onChange={(e) => setDigit(i, e.target.value)}
            inputMode="numeric"
            maxLength={1}
            className="h-14 w-12 rounded-xl border-0 bg-white/95 text-center text-xl font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
          />
        ))}
      </div>
      <div className="mt-auto pb-10">
        <PrimaryButton variant="inverted" disabled={!complete} onClick={() => navigate('/auth/patient-info')}>
          Continue
        </PrimaryButton>
      </div>
    </div>
  )
}
