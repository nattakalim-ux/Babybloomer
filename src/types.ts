export type ThemeKey =
  | 'adl'
  | 'arm_shoulder'
  | 'hand_fine_motor'
  | 'balance_mobility'
  | 'cognitive'
  | 'life_roles'

export type DifficultyLevel = 1 | 2 | 3 | 4

export interface Activity {
  id: string
  name: string
  theme: ThemeKey
  subtitle: string
  difficultyLevel: DifficultyLevel
  equipmentNeeded: string[]
  spaceNeeded: string
  timeNeeded: string
  instructions: {
    repeatCue: string
    steps: string[]
    adaptation: string
  }
}

export type ProgressDisplay = 'bar' | 'graph' | 'badges' | 'levels' | 'calendar'

export interface OnboardingAnswers {
  goals: string[]
  affectedArm: 'left' | 'right' | 'both' | null
  hardestMovement: string | null
  fingerClosure: string | null
  shoulderDirection: string | null
  daysPerWeek: number | null
  sessionLength: string | null
  preferredTime: string | null
  spaceAvailable: string | null
  exerciseLocation: string | null
  equipment: string[]
  hasTripod: boolean | null
  whoHelps: string | null
  confidence: number | null
  armLiftLevel: string | null
  graspStrength: string | null
  releaseAbility: string | null
  fatigue: number | null
  pain: string | null
  overallFunction: number | null
  motivators: string[]
  reminderFrequency: string | null
  progressDisplay: ProgressDisplay | null
}

export interface Patient {
  name: string
  age: string
  gender: string
  affectedSide: 'left' | 'right' | 'both' | null
  strokeType: string
  onboarding: OnboardingAnswers
}

export type LogSource = 'home' | 'clinic'
export type DifficultyRating = 'easy' | 'moderate' | 'hard'

export interface SessionLog {
  id: string
  activityId: string
  date: string
  completed: boolean
  difficultyRating: DifficultyRating
  intensityRating: number
  satisfactionRating: number
  comments: string
  source: LogSource
  photoUrl?: string
}

export interface Visit {
  id: string
  date: string
  notes: string
  photoUrls: string[]
  linkedSessionLogIds: string[]
}

export interface AppState {
  onboardingComplete: boolean
  patient: Patient
  sessionLogs: SessionLog[]
  visits: Visit[]
}

export const emptyOnboarding: OnboardingAnswers = {
  goals: [],
  affectedArm: null,
  hardestMovement: null,
  fingerClosure: null,
  shoulderDirection: null,
  daysPerWeek: null,
  sessionLength: null,
  preferredTime: null,
  spaceAvailable: null,
  exerciseLocation: null,
  equipment: [],
  hasTripod: null,
  whoHelps: null,
  confidence: null,
  armLiftLevel: null,
  graspStrength: null,
  releaseAbility: null,
  fatigue: null,
  pain: null,
  overallFunction: null,
  motivators: [],
  reminderFrequency: null,
  progressDisplay: null,
}

export const emptyPatient: Patient = {
  name: '',
  age: '',
  gender: '',
  affectedSide: null,
  strokeType: '',
  onboarding: emptyOnboarding,
}

export const initialAppState: AppState = {
  onboardingComplete: false,
  patient: emptyPatient,
  sessionLogs: [],
  visits: [],
}
