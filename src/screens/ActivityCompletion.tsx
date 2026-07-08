import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { getActivity } from '../data/activities'
import { useApp } from '../store/AppContext'
import { BackHeader, OptionCard, PrimaryButton } from '../components/ui'
import type { DifficultyRating } from '../types'

const DIFFICULTIES: { value: DifficultyRating; label: string }[] = [
  { value: 'easy', label: 'Easy' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'hard', label: 'Hard' },
]

export function ActivityCompletion() {
  const { id } = useParams()
  const navigate = useNavigate()
  const activity = id ? getActivity(id) : undefined
  const { addSessionLog } = useApp()

  const [difficulty, setDifficulty] = useState<DifficultyRating | null>(null)
  const [intensity, setIntensity] = useState(5)
  const [satisfaction, setSatisfaction] = useState(5)
  const [comments, setComments] = useState('')
  const [done, setDone] = useState(false)

  if (!activity) return null

  function handleSubmit() {
    addSessionLog({
      id: crypto.randomUUID(),
      activityId: activity!.id,
      date: new Date().toISOString(),
      completed: true,
      difficultyRating: difficulty ?? 'moderate',
      intensityRating: intensity,
      satisfactionRating: satisfaction,
      comments,
      source: 'home',
    })
    setDone(true)
    setTimeout(() => navigate('/home'), 1400)
  }

  if (done) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-[#f7f7fb] px-6 text-center">
        <CheckCircle2 size={56} className="text-emerald-500" />
        <h1 className="text-xl font-extrabold text-gray-900">Nice work!</h1>
        <p className="text-sm text-gray-500">{activity.name} was logged to your progress.</p>
      </div>
    )
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#f7f7fb]">
      <BackHeader title="Mark Complete" />
      <div className="flex-1 space-y-7 px-5 pt-4">
        <div>
          <p className="text-sm font-bold text-gray-900">How difficult was "{activity.name}"?</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {DIFFICULTIES.map((d) => (
              <OptionCard key={d.value} label={d.label} selected={difficulty === d.value} onClick={() => setDifficulty(d.value)} />
            ))}
          </div>
        </div>

        <RatingSlider label="Intensity" value={intensity} onChange={setIntensity} />
        <RatingSlider label="Satisfaction" value={satisfaction} onChange={setSatisfaction} />

        <div>
          <p className="text-sm font-bold text-gray-900">Comments (optional)</p>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            rows={3}
            placeholder="Anything you noticed today..."
            className="mt-2 w-full rounded-2xl border border-gray-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
          />
        </div>
      </div>

      <div className="px-5 pb-10 pt-4">
        <PrimaryButton disabled={!difficulty} onClick={handleSubmit}>
          Save
        </PrimaryButton>
      </div>
    </div>
  )
}

function RatingSlider({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-gray-900">{label}</p>
        <span className="text-sm font-bold text-brand-600">{value}/10</span>
      </div>
      <input
        type="range"
        min={0}
        max={10}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full accent-brand-500"
      />
    </div>
  )
}
