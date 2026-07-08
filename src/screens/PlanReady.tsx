import { PartyPopper } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../store/AppContext'
import { PrimaryButton, Card } from '../components/ui'

export function PlanReady() {
  const navigate = useNavigate()
  const { state, completeOnboarding } = useApp()
  const { patient } = state

  function start() {
    completeOnboarding()
    navigate('/home')
  }

  return (
    <div className="gradient-splash flex min-h-dvh flex-col items-center px-6 pt-16 text-center text-white">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20">
        <PartyPopper size={36} />
      </div>
      <h1 className="mt-6 text-2xl font-extrabold">Your plan is ready, {patient.name || 'there'}!</h1>
      <p className="mt-2 text-sm text-white/85">
        Here's a quick summary based on what you told us.
      </p>

      <Card className="mt-8 w-full space-y-3 text-left text-gray-800">
        <SummaryRow label="Days per week" value={patient.onboarding.daysPerWeek ? `${patient.onboarding.daysPerWeek} days` : '—'} />
        <SummaryRow label="Session length" value={patient.onboarding.sessionLength ? `${patient.onboarding.sessionLength} min` : '—'} />
        <SummaryRow label="Affected side" value={patient.affectedSide ?? '—'} />
        <SummaryRow
          label="Progress view"
          value={patient.onboarding.progressDisplay ?? '—'}
        />
        <SummaryRow label="Reminders" value={patient.onboarding.reminderFrequency ?? '—'} />
      </Card>

      <div className="mt-auto w-full pb-10 pt-8">
        <PrimaryButton variant="inverted" onClick={start}>
          Start My Plan
        </PrimaryButton>
      </div>
    </div>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-gray-100 pb-2 last:border-0 last:pb-0">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-bold capitalize text-gray-900">{value}</span>
    </div>
  )
}
