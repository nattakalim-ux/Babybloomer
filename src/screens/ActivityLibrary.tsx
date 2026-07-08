import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ACTIVITIES, THEME_META, difficultyLabel } from '../data/activities'
import type { ThemeKey } from '../types'

const THEME_ORDER: ThemeKey[] = ['adl', 'arm_shoulder', 'hand_fine_motor', 'balance_mobility', 'cognitive', 'life_roles']

export function ActivityLibrary() {
  const location = useLocation()
  const initialTheme = (location.state as { theme?: ThemeKey } | null)?.theme
  const [theme, setTheme] = useState<ThemeKey | 'all'>(initialTheme ?? 'all')
  const [level, setLevel] = useState<number | 'all'>('all')

  const results = useMemo(
    () =>
      ACTIVITIES.filter((a) => (theme === 'all' || a.theme === theme) && (level === 'all' || a.difficultyLevel === level)),
    [theme, level],
  )

  return (
    <div className="pb-6">
      <div className="px-5 pt-8">
        <h1 className="text-2xl font-extrabold text-gray-900">Activity Library</h1>
        <p className="mt-1 text-sm text-gray-500">Browse by theme or difficulty level.</p>
      </div>

      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto px-5 pb-1">
        <FilterChip active={theme === 'all'} onClick={() => setTheme('all')}>
          All themes
        </FilterChip>
        {THEME_ORDER.map((t) => (
          <FilterChip key={t} active={theme === t} onClick={() => setTheme(t)}>
            {THEME_META[t].label}
          </FilterChip>
        ))}
      </div>

      <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto px-5 pb-1">
        <FilterChip active={level === 'all'} onClick={() => setLevel('all')}>
          All levels
        </FilterChip>
        {[1, 2, 3, 4].map((l) => (
          <FilterChip key={l} active={level === l} onClick={() => setLevel(l)}>
            {difficultyLabel(l)}
          </FilterChip>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 px-5">
        {results.map((activity) => {
          const meta = THEME_META[activity.theme]
          return (
            <Link
              key={activity.id}
              to={`/activity/${activity.id}`}
              className="rounded-2xl bg-white p-3 shadow-sm active:scale-[0.98]"
            >
              <div
                className="flex h-20 w-full items-center justify-center rounded-xl text-3xl font-bold"
                style={{ background: meta.bg, color: meta.color }}
              >
                {activity.name[0]}
              </div>
              <p className="mt-2 text-sm font-bold text-gray-900">{activity.name}</p>
              <p className="mt-0.5 text-xs" style={{ color: meta.color }}>
                {meta.label}
              </p>
              <p className="mt-1 text-[11px] font-semibold text-gray-400">
                {difficultyLabel(activity.difficultyLevel)}
              </p>
            </Link>
          )
        })}
        {results.length === 0 && (
          <p className="col-span-2 mt-8 text-center text-sm text-gray-400">No activities match these filters.</p>
        )}
      </div>
    </div>
  )
}

function FilterChip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
        active ? 'bg-brand-500 text-white' : 'bg-white text-gray-500 shadow-sm'
      }`}
    >
      {children}
    </button>
  )
}
