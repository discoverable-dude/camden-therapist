'use client'
import { useIsPresentationTool } from 'next-sanity/hooks'

// Shown when draft mode is on outside the Studio, so it's obvious unpublished content is visible.
export function DraftModeBar() {
  const isPresentationTool = useIsPresentationTool()
  if (isPresentationTool !== false) return null
  return (
    <div style={{ position: 'fixed', bottom: 16, left: 16, zIndex: 60, background: 'var(--ink)', color: '#fff', padding: '10px 16px', borderRadius: 999, fontSize: 14 }}>
      Previewing unpublished changes. <a href="/api/draft-mode/disable" style={{ color: '#fff', fontWeight: 600 }}>Exit preview</a>
    </div>
  )
}
