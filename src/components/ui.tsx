import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export function PrimaryButton({
  children,
  className = '',
  variant = 'brand',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; variant?: 'brand' | 'inverted' }) {
  const variantClass =
    variant === 'inverted'
      ? 'bg-white text-brand-600'
      : 'bg-brand-500 text-white disabled:bg-brand-200'
  return (
    <button
      className={`w-full rounded-2xl py-4 text-center text-base font-bold transition active:scale-[0.98] disabled:cursor-not-allowed ${variantClass} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export function SecondaryButton({
  children,
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button
      className={`w-full rounded-2xl border-2 border-brand-200 bg-white py-4 text-center text-base font-bold text-brand-600 transition active:scale-[0.98] ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export function BackHeader({ title, onBack }: { title?: string; onBack?: () => void }) {
  const navigate = useNavigate()
  return (
    <div className="flex items-center gap-2 px-5 pt-6 pb-2">
      <button
        onClick={() => (onBack ? onBack() : navigate(-1))}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm active:scale-95"
        aria-label="Go back"
      >
        <ChevronLeft size={20} />
      </button>
      {title && <h1 className="text-lg font-bold text-gray-900">{title}</h1>}
    </div>
  )
}

export function StepProgress({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex gap-1.5 px-5">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={`h-1.5 flex-1 rounded-full ${i < current ? 'bg-brand-500' : 'bg-brand-100'}`}
        />
      ))}
    </div>
  )
}

export function OptionCard({
  label,
  selected,
  onClick,
}: {
  label: string
  selected: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full rounded-2xl border-2 px-4 py-4 text-left text-base font-semibold transition active:scale-[0.99] ${
        selected
          ? 'border-brand-500 bg-brand-50 text-brand-700'
          : 'border-transparent bg-white text-gray-700 shadow-sm'
      }`}
    >
      {label}
    </button>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl bg-white p-4 shadow-sm ${className}`}>{children}</div>
  )
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="px-5 pt-6 pb-2 text-sm font-bold uppercase tracking-wide text-gray-400">
      {children}
    </h2>
  )
}
