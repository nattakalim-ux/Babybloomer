import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PrimaryButton } from '../components/ui'
import { Sprout } from 'lucide-react'

export function AuthPhone() {
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')

  return (
    <div className="gradient-splash flex min-h-dvh flex-col px-6 pt-16 text-white">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-lg">
        <Sprout size={26} className="text-brand-500" />
      </div>
      <h1 className="mt-8 text-2xl font-extrabold">Welcome</h1>
      <p className="mt-1 text-sm text-white/85">
        Enter your mobile number to get started with your recovery plan.
      </p>
      <div className="mt-8">
        <label className="text-xs font-semibold text-white/80">Mobile number</label>
        <input
          type="tel"
          inputMode="numeric"
          placeholder="08X XXX XXXX"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="mt-2 w-full rounded-2xl border-0 bg-white/95 px-4 py-4 text-base font-semibold text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
        />
      </div>
      <div className="mt-auto pb-10">
        <PrimaryButton
          variant="inverted"
          disabled={phone.trim().length < 6}
          onClick={() => navigate('/auth/otp')}
        >
          Continue
        </PrimaryButton>
      </div>
    </div>
  )
}
