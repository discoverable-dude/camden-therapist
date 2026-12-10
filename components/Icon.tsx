import { stegaClean } from 'next-sanity'
import type { IconName } from '@/lib/types'

const PATHS: Record<IconName | 'arrow' | 'check' | 'mail' | 'phone', React.ReactNode> = {
  shield: (<><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" /><path d="M9 12l2 2 4-4" /></>),
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />,
  pin: (<><path d="M12 21s-6-5.4-6-11a6 6 0 0112 0c0 5.6-6 11-6 11z" /><circle cx="12" cy="10" r="2.2" /></>),
  screen: (<><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: (<><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>),
  wave: (<><path d="M3 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0" /><path d="M3 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0" opacity=".5" /></>),
  leaf: (<><path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z" /><path d="M5 19L14 10" /></>),
  chat: <path d="M4 5h16v10H9l-5 4V5z" />,
  split: (<><path d="M12 21v-7M12 14L6 5M12 14l6-9" /><path d="M6 9V5h4M18 9V5h-4" /></>),
  mail: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>),
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />,
}

export type AnyIcon = keyof typeof PATHS

export function Icon({ name }: { name: AnyIcon }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[stegaClean(name)] ?? PATHS.heart}
    </svg>
  )
}
