import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { me, users, type Channel, type Message } from '../data/mock'

type Props = {
  channel: Channel
  messages: Message[]
  onSend: (text: string) => void
}

const time = (iso: string) =>
  new Date(iso).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })

export default function ChatPane({ channel, messages, onSend }: Props) {
  const [draft, setDraft] = useState('')
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
  }, [messages.length, channel.id])

  function submit() {
    const text = draft.trim()
    if (!text) return
    onSend(text)
    setDraft('')
  }

  function onKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter 전송, Shift+Enter 줄바꿈 (한글 조합 중에는 무시)
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <section className="chat">
      <header className="chat-header">
        <span className="chat-title">
          {channel.kind === 'channel' ? '#' : ''}
          {channel.name}
        </span>
        <span className="chat-sub">메시지 {messages.length}개</span>
      </header>

      <div className="chat-body">
        {messages.map((m, i) => {
          const u = users[m.userId]
          const mine = m.userId === me.id
          const grouped = i > 0 && messages[i - 1].userId === m.userId
          return (
            <div key={m.id} className={`msg ${mine ? 'mine' : ''} ${grouped ? 'grouped' : ''}`}>
              {!grouped && !mine && <div className="avatar">{u.name.slice(0, 1)}</div>}
              <div className="msg-main">
                {!grouped && !mine && (
                  <div className="msg-meta">
                    <b>{u.name}</b> <span>{u.team}</span>
                  </div>
                )}
                <div className="msg-row">
                  <div className="bubble">{m.text}</div>
                  <time>{time(m.at)}</time>
                </div>
              </div>
            </div>
          )
        })}
        <div ref={endRef} />
      </div>

      <footer className="composer">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKey}
          placeholder={`${channel.name}에 메시지 보내기 (Enter 전송, Shift+Enter 줄바꿈)`}
          rows={2}
        />
        <button onClick={submit} disabled={!draft.trim()}>
          전송
        </button>
      </footer>
    </section>
  )
}
