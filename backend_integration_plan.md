# 백엔드 연동 계획

현재 `frontapp`은 Vite + React 19 + TypeScript SPA로, 모든 데이터(게시글, 댓글, 채팅, 나눔, 프로필 등)가
브라우저 `localStorage` + 목업 데이터(`src/data/*.ts`)로만 동작한다. 여러 사용자가 실제로 데이터를
공유하려면 백엔드/DB/API 연동이 필요하다.

## 왜 이 구조가 유리한가

컴포넌트들은 `useMyProfile`, `useComments`, `useScrapLists` 같은 훅을 통해서만 데이터에 접근하고,
실제 저장 로직은 `src/store/*.ts`에 격리돼 있다. 그래서 컴포넌트를 거의 건드리지 않고 **스토어 내부만**
`localStorage` → 실제 API 호출로 바꾸는 점진적 교체가 가능하다. `src/types.ts`의 인터페이스
(`User`, `Post`, `Comment`, `SharingItem`, `ChatRoom`, `FeedTip` 등)가 DB 스키마 초안 역할도 해준다.

## 백엔드 방식 비교

| 방식 | 장점 | 단점 |
|---|---|---|
| **Supabase** (Postgres 기반 BaaS) | 관계형 DB라 현재 데이터 구조(User↔Post↔Comment↔ScrapList 등 참조 많음)와 궁합이 좋음. Row Level Security로 권한 처리 간단. 인증+실시간(채팅용)+파일 스토리지 내장. 오픈소스라 나중에 자체 호스팅 이전 가능(락인 적음) | 무료 티어는 장기 미사용 시 프로젝트 일시정지. 트래픽 커지면 유료 전환 필요 |
| **Firebase** (Firestore NoSQL 기반 BaaS) | 실시간 기능 강력, 문서화 잘 됨 | NoSQL이라 "게시글+댓글+작성자" 같은 관계형 조회 시 데이터 중복 저장/여러 쿼리 필요. 읽기/쓰기 횟수 기반 과금이라 비용 예측 어려움 |
| **직접 백엔드**(Node/Express 등) + 클라우드 DB | 완전한 자유도, 벤더 종속 없음 | 인증·파일 업로드·실시간(웹소켓) 전부 직접 구현/운영. 개발 기간이 BaaS 대비 훨씬 김 |

**추천: Supabase.** 이 프로젝트 데이터가 관계형이라 잘 맞고, 인증·실시간·스토리지가 한 번에 해결되며,
1인/소규모 프로젝트에서 가장 빠르게 "실제 여러 사용자가 쓰는 앱"으로 갈 수 있다.

## 진행 순서

1. **백엔드/DB 방식 확정** (위 비교표 기준)
2. **`types.ts` 기반 실제 테이블 설계** — `User`, `Post`, `Comment`, `SharingItem`, `ChatRoom`,
   `ChatMessage`, `FeedTip`, `ScrapList` 등을 그대로 테이블화
3. **인증부터 교체** — 지금은 가짜 회원가입/로그인(그냥 localStorage 플래그만 세팅)이라 가장 먼저 손봐야 함
4. **서버 상태 관리 도입** — 지금 쓰는 `useSyncExternalStore` 패턴은 동기 localStorage 전용이라,
   비동기 API 호출·캐싱·재시도를 다루려면 TanStack Query(React Query) 도입을 권장
5. **스토어 하나씩 교체** — 게시글/댓글/스크랩 → 나눔 → 채팅(실시간이라 별도 처리 필요) 순으로 진행
6. **파일 업로드 이전** — 프로필 사진처럼 지금 base64로 저장 중인 것들을 실제 파일 스토리지(Supabase
   Storage 등)로 이전

## 참고: 현재 아키텍처

- 상태 관리: 커스텀 "store + hook" 패턴(`useSyncExternalStore` 기반), Redux/Zustand 없음
- 데이터 영속성: `localStorage`만 사용, 서버 없음
- 인증: 가짜 로그인/회원가입 — 실제 검증 없이 `onboardingStore` 플래그만 세팅
- 실시간 채팅: 목업 데이터, 실제 실시간 통신 없음
