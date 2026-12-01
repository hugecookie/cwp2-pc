import { useEffect, useMemo, useRef, useState } from 'react'
import {
  channels as initialChannels,
  fakeReply,
  initialMessages,
  initialNotices,
  me,
  type Channel,
  type Message,
  type Notice
} from './data/mock'
import NavRail, { type Section } from './components/NavRail'
import ChannelList from './components/ChannelList'
import ChatPane from './components/ChatPane'
import NoticeCenter from './components/NoticeCenter'
import Placeholder from './components/Placeholder'

export default function App() {
  const [section, setSection] = useState<Section>('messenger')
  const firstId = 'c2'
  const [channels, setChannels] = useState<Channel[]>(() =>
    initialChannels.map((c) => (c.id === firstId ? { ...c, unread: 0 } : c))
  )
  const [activeId, setActiveId] = useState<string>(firstId)
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [notices, setNotices] = useState<Notice[]>(initialNotices)
  const [appInfo, setAppInfo] = useState<string>('')
  const seq = useRef(0)

  useEffect(() => {
    window.cwp
      ?.getAppInfo()
      .then((i) => setAppInfo(`v${i.version} · Electron ${i.electron}`))
      .catch(() => setAppInfo(''))
  }, [])

  const active = channels.find((c) => c.id === activeId)!
  const activeMessages = useMemo(
    () => messages.filter((m) => m.channelId === activeId),
    [messages, activeId]
  )
  const unreadNotices = notices.filter((n) => !n.read).length

  function openChannel(id: string) {
    setActiveId(id)
    setChannels((cs) => cs.map((c) => (c.id === id ? { ...c, unread: 0 } : c)))
  }

  function send(text: string) {
    const n = ++seq.current
    const mine: Message = {
      id: `s${n}`,
      channelId: activeId,
      userId: me.id,
      text,
      at: new Date().toISOString()
    }
    setMessages((ms) => [...ms, mine])

    // 서버 대신 잠시 뒤 상대방 답장을 흉내 낸다.
    const channelId = activeId
    window.setTimeout(() => {
      setMessages((ms) => [...ms, fakeReply(channelId, n)])
    }, 1200)
  }

  return (
    <div className="app">
      <NavRail
        section={section}
        onChange={setSection}
        unreadNotices={unreadNotices}
        footer={appInfo}
      />
      {section === 'messenger' && (
        <>
          <ChannelList channels={channels} activeId={activeId} onSelect={openChannel} />
          <ChatPane channel={active} messages={activeMessages} onSend={send} />
        </>
      )}
      {section === 'notices' && (
        <NoticeCenter
          notices={notices}
          onRead={(id) =>
            setNotices((ns) => ns.map((x) => (x.id === id ? { ...x, read: true } : x)))
          }
          onReadAll={() => setNotices((ns) => ns.map((x) => ({ ...x, read: true })))}
        />
      )}
      {section === 'tasks' && <Placeholder title="업무·과제 관리" />}
      {section === 'calendar' && <Placeholder title="일정 및 회의실 예약" />}
    </div>
  )
}
