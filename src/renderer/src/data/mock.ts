// 백엔드(추후 k8s 배포 예정) 대신 쓰는 가짜 데이터.
// 실제 서버가 생기면 이 파일을 API 호출로 바꾸면 된다.

export type User = { id: string; name: string; team: string }

export type Message = {
  id: string
  channelId: string
  userId: string
  text: string
  at: string // ISO 시각
}

export type Channel = {
  id: string
  name: string
  kind: 'channel' | 'dm'
  unread: number
}

export type Notice = {
  id: string
  kind: 'mention' | 'task' | 'meeting'
  title: string
  body: string
  at: string
  read: boolean
}

export const me: User = { id: 'u0', name: '나', team: 'CWP팀' }

export const users: Record<string, User> = {
  u0: me,
  u1: { id: 'u1', name: '김민준', team: 'CWP팀' },
  u2: { id: 'u2', name: '이서연', team: 'CWP팀' },
  u3: { id: 'u3', name: '박지훈', team: 'CDP팀' }
}

export const channels: Channel[] = [
  { id: 'c1', name: '공지사항', kind: 'channel', unread: 1 },
  { id: 'c2', name: 'cwp-2.0-개발', kind: 'channel', unread: 3 },
  { id: 'c3', name: '배포-k8s', kind: 'channel', unread: 0 },
  { id: 'd1', name: '김민준', kind: 'dm', unread: 0 },
  { id: 'd2', name: '이서연', kind: 'dm', unread: 2 }
]

const t = (h: number, m: number): string => {
  const d = new Date()
  d.setHours(h, m, 0, 0)
  return d.toISOString()
}

export const initialMessages: Message[] = [
  { id: 'm1', channelId: 'c1', userId: 'u3', text: '이번 주 금요일 폐쇄망 반입 일정이 확정되었습니다.', at: t(9, 2) },
  { id: 'm2', channelId: 'c2', userId: 'u1', text: 'PC는 Electron + React로 가고, 모바일은 React Native로 맞추기로 했어요.', at: t(10, 15) },
  { id: 'm3', channelId: 'c2', userId: 'u2', text: 'WPF 버전 화면 목록 정리해서 올려둘게요.', at: t(10, 18) },
  { id: 'm4', channelId: 'c2', userId: 'u1', text: '공통 컴포넌트는 웹/RN 둘 다 쓸 수 있게 로직만 분리해 둡시다.', at: t(10, 21) },
  { id: 'm5', channelId: 'c3', userId: 'u3', text: '프론트·백엔드 이미지 둘 다 내부 레지스트리에 올렸습니다.', at: t(11, 40) },
  { id: 'm6', channelId: 'd1', userId: 'u1', text: '오후에 화면 구조 같이 볼 수 있을까요?', at: t(13, 5) },
  { id: 'm7', channelId: 'd2', userId: 'u2', text: '알림센터 디자인 시안 공유드려요.', at: t(14, 30) },
  { id: 'm8', channelId: 'd2', userId: 'u2', text: '확인 부탁드립니다!', at: t(14, 31) }
]

export const initialNotices: Notice[] = [
  { id: 'n1', kind: 'mention', title: '#cwp-2.0-개발', body: '김민준님이 회원님을 언급했습니다.', at: t(10, 21), read: false },
  { id: 'n2', kind: 'task', title: '과제 배정', body: '"알림센터 화면 구현"이 배정되었습니다.', at: t(11, 0), read: false },
  { id: 'n3', kind: 'meeting', title: '회의 알림', body: '15:00 주간업무 보고 (3층 회의실)', at: t(12, 0), read: true }
]

const replies = ['확인했습니다.', '좋아요, 그렇게 진행하죠.', '내일 오전까지 정리해 볼게요.', '👍']

export function fakeReply(channelId: string, seq: number): Message {
  const ch = channels.find((c) => c.id === channelId)
  const userId = ch?.kind === 'dm' ? (channelId === 'd1' ? 'u1' : 'u2') : 'u1'
  return {
    id: `r${seq}`,
    channelId,
    userId,
    text: replies[seq % replies.length],
    at: new Date().toISOString()
  }
}
