# CWP 2.0 PC (학습용)

Clush Workplace 2.0 PC 클라이언트를 Electron + React + TypeScript로 만들어 보는 학습 프로젝트입니다.

## 구성

| 영역 | 기술 | 위치 |
| --- | --- | --- |
| 데스크톱 껍데기 | Electron (main 프로세스) | `src/main` |
| 렌더러와의 연결 | preload + contextBridge | `src/preload` |
| 화면 | React + Vite | `src/renderer` |
| 데이터 | 가짜 데이터 (추후 k8s 위 백엔드 API로 교체) | `src/renderer/src/data/mock.ts` |

폐쇄망 배포를 전제로 외부 CDN·웹폰트를 쓰지 않고, CSP로 앱 내부 파일만 불러오도록 막아 두었습니다.

## 화면

- 메신저: 채널/DM 목록, 검색, 대화, 메시지 전송(가짜 답장)
- 알림센터: 멘션·과제·회의 알림, 읽음 처리
- 과제, 일정: 자리만 잡아 둠

## 실행

```powershell
npm install
npm run dev
```

- `npm run build`: `out/` 폴더로 빌드
- `npm run typecheck`: 타입 검사
