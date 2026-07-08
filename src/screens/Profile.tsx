import { UserRound } from 'lucide-react'
import { useApp } from '../store/AppContext'
import { Card, SectionLabel } from '../components/ui'

const GOAL_LABELS: Record<string, string> = {
  shoulder: 'Shoulder movement',
  elbow: 'Elbow movement',
  wrist: 'Wrist movement',
  finger: 'Finger movement',
  hand_strength: 'Hand strength',
  coordination: 'Coordination',
  daily_activities: 'Daily activities',
  reduce_stiffness: 'Reduce stiffness',
  reduce_pain: 'Reduce pain',
  other: 'Other',
}

const MOCK_ASSESSMENTS = [
  { name: 'Fugl-Meyer Assessment (Upper Extremity)', date: '2026-05-12', score: '38 / 66', note: 'Entered by OT — view only' },
  { name: 'Action Research Arm Test (ARAT)', date: '2026-05-12', score: '24 / 57', note: 'Entered by OT — view only' },
]

export function Profile() {
  const { state } = useApp()
  const { patient, sessionLogs, visits } = state

  const timeline = [
    ...sessionLogs.map((l) => ({ date: l.date, label: 'Home session logged' })),
    ...visits.map((v) => ({ date: v.date, label: 'Clinic visit logged' })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <div className="pb-8">
      <div className="gradient-splash flex flex-col items-center px-5 pb-8 pt-10 text-white">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
          <UserRound size={28} />
        </div>
        <h1 className="mt-3 text-xl font-extrabold">{patient.name || 'Patient'}</h1>
        <p className="text-sm text-white/80">
          {patient.age ? `${patient.age} years old` : ''} {patient.affectedSide ? `· ${patient.affectedSide} side affected` : ''}
        </p>
      </div>

      <SectionLabel>Rehabilitation Goals</SectionLabel>
      <div className="px-5">
        <Card>
          <div className="flex flex-wrap gap-2">
            {patient.onboarding.goals.length === 0 && <p className="text-sm text-gray-400">No goals set yet.</p>}
            {patient.onboarding.goals.map((g) => (
              <span key={g} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-600">
                {GOAL_LABELS[g] ?? g}
              </span>
            ))}
          </div>
        </Card>
      </div>

      <SectionLabel>Assessment Scores on File</SectionLabel>
      <div className="space-y-3 px-5">
        {MOCK_ASSESSMENTS.map((a) => (
          <Card key={a.name}>
            <p className="text-sm font-bold text-gray-900">{a.name}</p>
            <div className="mt-1 flex items-center justify-between">
              <p className="text-xs text-gray-400">{a.date}</p>
              <p className="text-sm font-extrabold text-brand-600">{a.score}</p>
            </div>
            <p className="mt-1 text-[11px] italic text-gray-400">{a.note}</p>
          </Card>
        ))}
      </div>

      <SectionLabel>Therapy Timeline</SectionLabel>
      <div className="px-5">
        <Card>
          {timeline.length === 0 && <p className="text-sm text-gray-400">Nothing logged yet.</p>}
          <ul className="space-y-3">
            {timeline.slice(0, 10).map((item, i) => (
              <li key={i} className="flex items-center justify-between border-b border-gray-50 pb-2 text-sm last:border-0 last:pb-0">
                <span className="font-semibold text-gray-700">{item.label}</span>
                <span className="text-xs text-gray-400">{new Date(item.date).toLocaleDateString()}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}
