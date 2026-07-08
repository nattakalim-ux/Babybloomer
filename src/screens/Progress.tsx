import { Link } from 'react-router-dom'
import { Award, Camera, Flame, Plus } from 'lucide-react'
import { useMemo } from 'react'
import { useApp } from '../store/AppContext'
import { ACTIVITIES, THEME_META, activitiesByTheme, getActivity } from '../data/activities'
import type { ThemeKey } from '../types'
import { Card } from '../components/ui'

const LIFE_THEMES: ThemeKey[] = ['adl', 'arm_shoulder', 'hand_fine_motor', 'balance_mobility', 'cognitive']

function computeStreak(dates: string[]): number {
  const days = new Set(dates.map((d) => new Date(d).toDateString()))
  let streak = 0
  const cursor = new Date()
  while (days.has(cursor.toDateString())) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

function themeProgress(theme: ThemeKey, completedActivityIds: Set<string>) {
  const total = activitiesByTheme(theme).length
  if (total === 0) return 0
  const done = activitiesByTheme(theme).filter((a) => completedActivityIds.has(a.id)).length
  return Math.round((done / total) * 100)
}

export function Progress() {
  const { state } = useApp()
  const { sessionLogs, visits, patient } = state
  const display = patient.onboarding.progressDisplay ?? 'bar'

  const completedActivityIds = useMemo(() => new Set(sessionLogs.map((l) => l.activityId)), [sessionLogs])
  const streak = useMemo(() => computeStreak(sessionLogs.map((l) => l.date)), [sessionLogs])
  const totalSessions = sessionLogs.length
  const level = Math.max(1, Math.floor(totalSessions / 5) + 1)
  const levelProgress = ((totalSessions % 5) / 5) * 100

  const lifeRolesProgress = useMemo(() => {
    const scores = LIFE_THEMES.map((t) => themeProgress(t, completedActivityIds))
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
  }, [completedActivityIds])

  const weeklyCounts = useMemo(() => {
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date()
      d.setDate(d.getDate() - (6 - i))
      return d
    })
    return days.map((d) => ({
      label: d.toLocaleDateString(undefined, { weekday: 'narrow' }),
      count: sessionLogs.filter((l) => new Date(l.date).toDateString() === d.toDateString()).length,
    }))
  }, [sessionLogs])

  const timeline = useMemo(() => {
    const sessionItems = sessionLogs.map((l) => ({ type: 'session' as const, date: l.date, log: l }))
    const visitItems = visits.map((v) => ({ type: 'visit' as const, date: v.date, visit: v }))
    return [...sessionItems, ...visitItems].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [sessionLogs, visits])

  return (
    <div className="pb-8">
      <div className="px-5 pt-8">
        <h1 className="text-2xl font-extrabold text-gray-900">Progress</h1>
        <p className="mt-1 text-sm text-gray-500">
          Every session you log — at home or at the clinic — counts toward this.
        </p>
      </div>

      <div className="mt-4 flex gap-3 px-5">
        <Card className="flex flex-1 items-center gap-3">
          <Flame size={22} className="text-orange-500" />
          <div>
            <p className="text-lg font-extrabold text-gray-900">{streak}</p>
            <p className="text-[11px] font-semibold text-gray-400">day streak</p>
          </div>
        </Card>
        <Card className="flex flex-1 items-center gap-3">
          <Award size={22} className="text-brand-500" />
          <div>
            <p className="text-lg font-extrabold text-gray-900">{totalSessions}</p>
            <p className="text-[11px] font-semibold text-gray-400">sessions logged</p>
          </div>
        </Card>
      </div>

      <div className="mt-5 px-5">
        {display === 'bar' && <BarView weeklyCounts={weeklyCounts} patient={patient} />}
        {display === 'graph' && <GraphView weeklyCounts={weeklyCounts} />}
        {display === 'badges' && <BadgesView totalSessions={totalSessions} streak={streak} visitCount={visits.length} />}
        {display === 'levels' && <LevelsView level={level} levelProgress={levelProgress} />}
        {display === 'calendar' && <CalendarView sessionLogs={sessionLogs} visits={visits} />}
      </div>

      <div className="mt-6 px-5">
        <Card>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-gray-900">Life Roles goal progress</h2>
            <span className="text-sm font-extrabold text-brand-600">{lifeRolesProgress}%</span>
          </div>
          <p className="mt-1 text-xs text-gray-400">
            Aggregated from your progress across ADL, Arm & Shoulder, Hand & Fine Motor, Balance, and Cognitive.
          </p>
          <div className="mt-3 h-2 w-full rounded-full bg-gray-100">
            <div className="h-2 rounded-full" style={{ width: `${lifeRolesProgress}%`, background: THEME_META.life_roles.color }} />
          </div>
        </Card>
      </div>

      <div className="mt-6 px-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900">History</h2>
          <Link
            to="/progress/log-visit"
            className="flex items-center gap-1 rounded-full bg-brand-500 px-3 py-1.5 text-xs font-bold text-white"
          >
            <Plus size={14} /> Log Clinic Visit
          </Link>
        </div>

        <div className="mt-3 space-y-3">
          {timeline.length === 0 && (
            <p className="mt-4 text-center text-sm text-gray-400">No sessions logged yet. Complete an activity to get started.</p>
          )}
          {timeline.map((item, i) =>
            item.type === 'session' ? (
              <SessionRow key={`s-${i}`} log={item.log} />
            ) : (
              <VisitRow key={`v-${i}`} visit={item.visit} />
            ),
          )}
        </div>
      </div>
    </div>
  )
}

function BarView({ weeklyCounts, patient }: { weeklyCounts: { label: string; count: number }[]; patient: ReturnType<typeof useApp>['state']['patient'] }) {
  const goal = patient.onboarding.daysPerWeek ?? 7
  const daysLogged = weeklyCounts.filter((d) => d.count > 0).length
  const pct = Math.min(100, Math.round((daysLogged / goal) * 100))
  return (
    <Card>
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-gray-900">This week</p>
        <p className="text-sm font-extrabold text-brand-600">
          {daysLogged}/{goal} days
        </p>
      </div>
      <div className="mt-3 h-3 w-full rounded-full bg-gray-100">
        <div className="h-3 rounded-full bg-brand-500 transition-all" style={{ width: `${pct}%` }} />
      </div>
    </Card>
  )
}

function GraphView({ weeklyCounts }: { weeklyCounts: { label: string; count: number }[] }) {
  const max = Math.max(1, ...weeklyCounts.map((d) => d.count))
  return (
    <Card>
      <p className="text-sm font-bold text-gray-900">This week</p>
      <div className="mt-4 flex items-end justify-between gap-2" style={{ height: 96 }}>
        {weeklyCounts.map((d, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
            <div
              className="w-full rounded-t-md bg-brand-400"
              style={{ height: `${(d.count / max) * 72 + (d.count > 0 ? 8 : 2)}px` }}
            />
            <span className="text-[10px] font-bold text-gray-400">{d.label}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}

function BadgesView({ totalSessions, streak, visitCount }: { totalSessions: number; streak: number; visitCount: number }) {
  const badges = [
    { label: 'First Session', earned: totalSessions >= 1 },
    { label: '5 Sessions', earned: totalSessions >= 5 },
    { label: '20 Sessions', earned: totalSessions >= 20 },
    { label: '3-Day Streak', earned: streak >= 3 },
    { label: '7-Day Streak', earned: streak >= 7 },
    { label: 'First Clinic Visit', earned: visitCount >= 1 },
  ]
  return (
    <div className="grid grid-cols-3 gap-3">
      {badges.map((b) => (
        <Card key={b.label} className={`flex flex-col items-center gap-2 text-center ${b.earned ? '' : 'opacity-40'}`}>
          <Award size={22} className={b.earned ? 'text-brand-500' : 'text-gray-300'} />
          <p className="text-[11px] font-bold text-gray-700">{b.label}</p>
        </Card>
      ))}
    </div>
  )
}

function LevelsView({ level, levelProgress }: { level: number; levelProgress: number }) {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-gray-900">Level {level}</p>
        <p className="text-xs font-semibold text-gray-400">{Math.round(levelProgress)}% to next level</p>
      </div>
      <div className="mt-3 h-3 w-full rounded-full bg-gray-100">
        <div className="h-3 rounded-full bg-brand-500" style={{ width: `${levelProgress}%` }} />
      </div>
    </Card>
  )
}

function CalendarView({ sessionLogs, visits }: { sessionLogs: { date: string }[]; visits: { date: string }[] }) {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDayOffset = new Date(year, month, 1).getDay()
  const loggedDays = new Set(sessionLogs.filter((l) => new Date(l.date).getMonth() === month).map((l) => new Date(l.date).getDate()))
  const visitDays = new Set(visits.filter((v) => new Date(v.date).getMonth() === month).map((v) => new Date(v.date).getDate()))

  return (
    <Card>
      <p className="text-sm font-bold text-gray-900">{now.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</p>
      <div className="mt-3 grid grid-cols-7 gap-y-2 text-center text-xs">
        {Array.from({ length: firstDayOffset }, (_, i) => (
          <div key={`pad-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1
          const isToday = day === now.getDate()
          return (
            <div key={day} className="flex flex-col items-center gap-0.5">
              <span className={`flex h-6 w-6 items-center justify-center rounded-full font-semibold ${isToday ? 'bg-brand-500 text-white' : 'text-gray-600'}`}>
                {day}
              </span>
              <div className="flex gap-0.5">
                {loggedDays.has(day) && <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />}
                {visitDays.has(day) && <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />}
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

function SessionRow({ log }: { log: import('../types').SessionLog }) {
  const activity = getActivity(log.activityId)
  const meta = activity ? THEME_META[activity.theme] : undefined
  return (
    <Card className="flex items-center gap-3">
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold"
        style={{ background: meta?.bg ?? '#eee', color: meta?.color ?? '#999' }}
      >
        {activity?.name[0] ?? '?'}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-gray-900">{activity?.name ?? ACTIVITIES.find((a) => a.id === log.activityId)?.name ?? 'Activity'}</p>
        <p className="text-xs text-gray-400">
          {new Date(log.date).toLocaleDateString()} · {log.source === 'home' ? 'Home' : 'Clinic'} · {log.difficultyRating}
        </p>
      </div>
    </Card>
  )
}

function VisitRow({ visit }: { visit: import('../types').Visit }) {
  return (
    <Card>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
          <Camera size={18} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-gray-900">Clinic Visit</p>
          <p className="text-xs text-gray-400">{new Date(visit.date).toLocaleDateString()}</p>
        </div>
      </div>
      {visit.notes && <p className="mt-2 text-xs text-gray-600">{visit.notes}</p>}
      {visit.photoUrls.length > 0 && (
        <div className="mt-2 flex gap-2 overflow-x-auto">
          {visit.photoUrls.map((src, i) => (
            <img key={i} src={src} alt="Visit result" className="h-16 w-16 shrink-0 rounded-xl object-cover" />
          ))}
        </div>
      )}
    </Card>
  )
}
