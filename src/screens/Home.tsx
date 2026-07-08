import { Link } from 'react-router-dom'
import { Bell, ChevronRight } from 'lucide-react'
import { useApp } from '../store/AppContext'
import { ACTIVITIES, THEME_META, difficultyLabel } from '../data/activities'
import type { ThemeKey } from '../types'

const THEME_ORDER: ThemeKey[] = ['adl', 'arm_shoulder', 'hand_fine_motor', 'balance_mobility', 'cognitive', 'life_roles']

function isToday(dateIso: string) {
  const d = new Date(dateIso)
  const now = new Date()
  return d.toDateString() === now.toDateString()
}

export function Home() {
  const { state } = useApp()
  const { patient, sessionLogs } = state

  const todaysPlan = ACTIVITIES.slice(0, 3)
  const loggedToday = sessionLogs.some((l) => isToday(l.date))
  const reminders = patient.onboarding.reminderFrequency

  return (
    <div className="pb-6">
      <div className="gradient-splash px-5 pb-8 pt-10 text-white">
        <p className="text-sm font-medium text-white/85">Good morning</p>
        <h1 className="mt-0.5 text-2xl font-extrabold">{patient.name || 'there'}</h1>
      </div>

      <div className="-mt-5 px-5">
        {!loggedToday && reminders !== 'none' && (
          <div className="mb-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-md">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
              <Bell size={18} />
            </div>
            <p className="text-sm font-semibold text-gray-700">
              You haven't logged a session today. A few minutes still counts.
            </p>
          </div>
        )}

        <h2 className="mb-3 text-base font-bold text-gray-900">Today's plan</h2>
        <div className="space-y-3">
          {todaysPlan.map((activity) => {
            const meta = THEME_META[activity.theme]
            return (
              <Link
                key={activity.id}
                to={`/activity/${activity.id}`}
                className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm active:scale-[0.99]"
              >
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-bold"
                  style={{ background: meta.bg, color: meta.color }}
                >
                  {activity.name[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-gray-900">{activity.name}</p>
                  <p className="text-xs text-gray-400">{difficultyLabel(activity.difficultyLevel)}</p>
                </div>
                <ChevronRight size={18} className="text-gray-300" />
              </Link>
            )
          })}
        </div>
      </div>

      <div className="mt-7 px-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900">Activities</h2>
          <Link to="/library" className="text-sm font-semibold text-brand-500">
            See all
          </Link>
        </div>

        <div className="space-y-6">
          {THEME_ORDER.map((theme) => {
            const meta = THEME_META[theme]
            const items = ACTIVITIES.filter((a) => a.theme === theme).slice(0, 4)
            return (
              <div key={theme}>
                <p className="mb-2 text-sm font-bold" style={{ color: meta.color }}>
                  {meta.label}
                </p>
                <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-1">
                  {items.map((activity) => (
                    <Link
                      key={activity.id}
                      to={`/activity/${activity.id}`}
                      className="w-32 shrink-0 rounded-2xl bg-white p-3 shadow-sm active:scale-[0.99]"
                    >
                      <div
                        className="flex h-16 w-full items-center justify-center rounded-xl text-2xl font-bold"
                        style={{ background: meta.bg, color: meta.color }}
                      >
                        {activity.name[0]}
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs font-bold text-gray-900">{activity.name}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
