import { useState } from 'react'
import type { Channel } from '../data/mock'

type Props = {
  channels: Channel[]
  activeId: string
  onSelect: (id: string) => void
}

export default function ChannelList({ channels, activeId, onSelect }: Props) {
  const [q, setQ] = useState('')
  const shown = channels.filter((c) => c.name.includes(q.trim()))

  const group = (kind: Channel['kind'], title: string) => (
    <div className="ch-group">
      <div className="ch-group-title">{title}</div>
      {shown
        .filter((c) => c.kind === kind)
        .map((c) => (
          <button
            key={c.id}
            className={`ch-item ${c.id === activeId ? 'active' : ''} ${c.unread ? 'unread' : ''}`}
            onClick={() => onSelect(c.id)}
          >
            <span className="ch-prefix">{kind === 'channel' ? '#' : '●'}</span>
            <span className="ch-name">{c.name}</span>
            {c.unread > 0 && <span className="badge">{c.unread}</span>}
          </button>
        ))}
    </div>
  )

  return (
    <aside className="channels">
      <div className="ch-header">Clush Workplace</div>
      <input
        className="ch-search"
        placeholder="채널·대화 검색"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {group('channel', '채널')}
      {group('dm', '다이렉트 메시지')}
    </aside>
  )
}
