import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../store/AppContext'
import { BackHeader, PrimaryButton } from '../components/ui'
import { PhotoInput } from '../components/PhotoInput'

export function LogVisit() {
  const navigate = useNavigate()
  const { addVisit } = useApp()
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [notes, setNotes] = useState('')
  const [photos, setPhotos] = useState<string[]>([])

  function handleSave() {
    addVisit({
      id: crypto.randomUUID(),
      date: new Date(date).toISOString(),
      notes,
      photoUrls: photos,
      linkedSessionLogIds: [],
    })
    navigate('/progress')
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#f7f7fb]">
      <BackHeader title="Log a Clinic Visit" />
      <div className="flex-1 space-y-6 px-5 pt-4">
        <p className="text-sm text-gray-500">
          Record what happened at the hospital or clinic — notes, or a photo of your assessment results.
        </p>

        <div>
          <label className="text-xs font-semibold text-gray-500">Visit date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-300"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-500">Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            placeholder="What did the therapist say? Any results or scores?"
            className="mt-2 w-full rounded-2xl border border-gray-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-500">Photo of results (optional)</label>
          <div className="mt-2">
            <PhotoInput photos={photos} onChange={setPhotos} label="Take photo" />
          </div>
        </div>
      </div>

      <div className="px-5 pb-10 pt-4">
        <PrimaryButton onClick={handleSave}>Save Visit</PrimaryButton>
      </div>
    </div>
  )
}
