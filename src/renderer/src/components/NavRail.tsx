export type Section = 'messenger' | 'notices' | 'tasks' | 'calendar'

const items: { id: Section; label: string; icon: string }[] = [
  { id: 'messenger', label: '메신저', icon: '💬' },
  { id: 'notices', label: '알림', icon: '🔔' },
  { id: 'tasks', label: '과제', icon: '✅' },
  { id: 'calendar', label: '일정', icon: '📅' }
]

type Props = {
  section: Section
  onChange: (s: Section) => void
  unreadNotices: number
  footer: string
}

export default function NavRail({ section, onChange, unreadNotices, footer }: Props) {
  return (
    <nav className="rail">
      <div className="rail-logo">CW</div>
      {items.map((it) => (
        <button
          key={it.id}
          className={`rail-item ${section === it.id ? 'active' : ''}`}
          onClick={() => onChange(it.id)}
          title={it.label}
        >
          <span className="rail-icon">{it.icon}</span>
          <span className="rail-label">{it.label}</span>
          {it.id === 'notices' && unreadNotices > 0 && (
            <span className="badge rail-badge">{unreadNotices}</span>
          )}
        </button>
      ))}
      <div className="rail-footer" title={footer}>
        {footer ? '2.0' : 'web'}
      </div>
    </nav>
  )
}
