export type PlanType = 'free' | 'pro'
export type EntryMood = 'joyful' | 'content' | 'neutral' | 'anxious' | 'sad' | 'angry' | 'excited' | 'grateful' | 'overwhelmed' | 'hopeful'
export type NarrativeStyle = 'reflective' | 'poetic' | 'cinematic' | 'analytical' | 'whimsical'
export type StoryFormat = 'vignette' | 'letter' | 'poem'
export type StoryStatus = 'pending' | 'generating' | 'completed' | 'failed'
export type WritingTone = 'casual' | 'reflective' | 'poetic'

export interface Profile {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  timezone: string
  onboarding_completed: boolean
  preferred_style: NarrativeStyle
  preferred_format: StoryFormat
  writing_tone: WritingTone
  onboarding_data: Record<string, unknown>
  streak_current: number
  streak_longest: number
  streak_last_entry: string | null
  total_entries: number
  total_words: number
  total_stories: number
  created_at: string
  updated_at: string
}

export interface JournalEntry {
  id: string
  user_id: string
  title: string | null
  raw_content: string
  content_json: unknown
  word_count: number
  mood: EntryMood | null
  mood_score: number | null
  tags: string[]
  entry_date: string
  is_private: boolean
  is_starred: boolean
  deleted_at: string | null
  created_at: string
  updated_at: string
}

export interface Story {
  id: string
  user_id: string
  entry_id: string
  status: StoryStatus
  style: NarrativeStyle
  format: StoryFormat
  narrative: string | null
  regeneration_count: number
  created_at: string
  updated_at: string
}

export interface Subscription {
  id: string
  user_id: string
  plan: PlanType
  status: string
  current_period_end: string | null
}