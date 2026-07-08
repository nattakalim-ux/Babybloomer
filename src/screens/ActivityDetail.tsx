import { useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CalendarPlus, Check, PlayCircle, Search, Share2, ShoppingBag } from 'lucide-react'
import { getActivity, THEME_META, difficultyLabel } from '../data/activities'
import { useApp } from '../store/AppContext'
import { BackHeader, PrimaryButton } from '../components/ui'

export function ActivityDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const activity = id ? getActivity(id) : undefined
  const { state } = useApp()
  const equipmentRef = useRef<HTMLDivElement>(null)
  const [scheduled, setScheduled] = useState(false)
  const [shared, setShared] = useState(false)

  if (!activity) {
    return (
      <div className="p-6">
        <p>Activity not found.</p>
        <Link to="/home" className="text-brand-500">Back to Home</Link>
      </div>
    )
  }

  const meta = THEME_META[activity.theme]
  const patientEquipment = state.patient.onboarding.equipment

  async function handleShare() {
    const text = `${activity!.name} — ${activity!.subtitle}`
    if (navigator.share) {
      try {
        await navigator.share({ title: activity!.name, text })
      } catch {
        /* user cancelled */
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text)
      setShared(true)
      setTimeout(() => setShared(false), 1800)
    }
  }

  return (
    <div className="pb-8">
      <BackHeader />

      <div className="px-5">
        <span
          className="inline-block rounded-full px-3 py-1 text-xs font-bold"
          style={{ background: meta.bg, color: meta.color }}
        >
          {meta.label}
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-gray-900">{activity.name}</h1>
        <p className="mt-1 text-sm text-gray-500">{activity.subtitle}</p>

        <div className="mt-4 grid grid-cols-4 gap-2">
          <ActionButton icon={CalendarPlus} label={scheduled ? 'Scheduled' : 'Schedule'} onClick={() => setScheduled(true)} active={scheduled} />
          <ActionButton icon={Search} label="Find Similar" onClick={() => navigate('/library', { state: { theme: activity.theme } })} />
          <ActionButton icon={ShoppingBag} label="Equipment" onClick={() => equipmentRef.current?.scrollIntoView({ behavior: 'smooth' })} />
          <ActionButton icon={Share2} label={shared ? 'Copied' : 'Share'} onClick={handleShare} active={shared} />
        </div>

        <div className="mt-6">
          <h2 className="text-base font-bold text-gray-900">Instructions & Tips</h2>
          <ol className="mt-3 space-y-3">
            <InstructionStep number={1} icon={PlayCircle} text="Watch a video demo first." />
            <InstructionStep number={2} text={activity.instructions.repeatCue} />
            {activity.instructions.steps.map((s, i) => (
              <InstructionStep key={i} number={3 + i} text={s} />
            ))}
          </ol>
          <div className="mt-3 rounded-2xl bg-brand-50 p-4 text-sm font-medium text-brand-700">
            <span className="font-bold">Adaptation: </span>
            {activity.instructions.adaptation}
          </div>
        </div>

        <div ref={equipmentRef} className="mt-6 rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-base font-bold text-gray-900">What you'll need</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <Row label="Equipment">
              {activity.equipmentNeeded.map((e) => (
                <span
                  key={e}
                  className={`mr-1.5 mb-1.5 inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${
                    e === 'none' || patientEquipment.includes(e)
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {e.replace('_', ' ')}
                  {patientEquipment.includes(e) && ' ✓ have it'}
                </span>
              ))}
            </Row>
            <Row label="Space">{activity.spaceNeeded}</Row>
            <Row label="Time">{activity.timeNeeded}</Row>
            <Row label="Level">{difficultyLabel(activity.difficultyLevel)}</Row>
          </dl>
        </div>
      </div>

      <div className="mt-6 px-5">
        <PrimaryButton onClick={() => navigate(`/activity/${activity.id}/complete`)}>
          Mark Complete
        </PrimaryButton>
      </div>
    </div>
  )
}

function ActionButton({
  icon: Icon,
  label,
  onClick,
  active,
}: {
  icon: typeof CalendarPlus
  label: string
  onClick: () => void
  active?: boolean
}) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1.5 rounded-2xl bg-white py-3 shadow-sm active:scale-95">
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-full ${
          active ? 'bg-emerald-100 text-emerald-600' : 'bg-brand-50 text-brand-500'
        }`}
      >
        {active ? <Check size={16} /> : <Icon size={16} />}
      </div>
      <span className="text-[10px] font-bold text-gray-500">{label}</span>
    </button>
  )
}

function InstructionStep({ number, icon: Icon, text }: { number: number; icon?: typeof PlayCircle; text: string }) {
  return (
    <li className="flex gap-3">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-600">
        {Icon ? <Icon size={14} /> : number}
      </span>
      <span className="text-sm leading-relaxed text-gray-700">{text}</span>
    </li>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-2 border-b border-gray-50 pb-2 last:border-0">
      <dt className="pt-1 text-xs font-semibold text-gray-400">{label}</dt>
      <dd className="max-w-[75%] text-right font-semibold text-gray-700">{children}</dd>
    </div>
  )
}
