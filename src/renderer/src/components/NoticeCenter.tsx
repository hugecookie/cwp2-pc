import type { Notice } from '../data/mock'

const icon: Record<Notice['kind'], string> = { mention: '@', task: '✓', meeting: '◷' }

type Props = {
  notices: Notice[]
  onRead: (id: string) => void
  onReadAll: () => void
}

export default function NoticeCenter({ notices, onRead, onReadAll }: Props) {
  return (
    <section className="panel">
      <header className="chat-header">
        <span className="chat-title">알림센터</span>
        <button className="link" onClick={onReadAll}>
          모두 읽음
        </button>
      </header>
      <ul className="notices">
        {notices.map((n) => (
          <li key={n.id} className={n.read ? 'read' : ''} onClick={() => onRead(n.id)}>
            <span className={`n-icon ${n.kind}`}>{icon[n.kind]}</span>
            <div>
              <div className="n-title">{n.title}</div>
              <div className="n-body">{n.body}</div>
            </div>
            <time>
              {new Date(n.at).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}
            </time>
          </li>
        ))}
      </ul>
    </section>
  )
}
