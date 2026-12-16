# Todo Tutorial

[Claude Code Playbook](https://docs.claude-hunt.com) 강의에서 작은 할 일 앱을 직접 만들어 보며 Claude Code 쓰는 법을 배우는 연습용 저장소입니다.

## 관련 링크

- 강의 본문: https://docs.claude-hunt.com
- 수강생 결과물 공유: https://claude-hunt.com

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn/ui (radix-maia 스타일, taupe 베이스)
- TypeScript / ESLint / Prettier
- 패키지 매니저: bun 1.3.6

## 시작하기

### 준비물

- [Bun](https://bun.sh) (이 저장소는 1.3.6 기준이며, 1.4.5에서도 동작을 확인했습니다)
- Node.js (Next.js 실행에 필요합니다. v24에서 확인했습니다)
- Git

### 설치와 실행

```bash
git clone https://github.com/fortunerich07/todo-tutorial.git
cd todo-tutorial
bun install
bun dev
```

`bun install`은 `bun.lock`에 맞춰 의존성을 설치합니다. 이어서 `bun dev`를 실행하고 `Ready` 메시지가 보이면, 브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다. 화면 제목(탭 제목)에 "오늘의 할 일"이 보이면 정상입니다. 서버는 `Ctrl+C`로 종료합니다.

### 자주 쓰는 스크립트

```bash
bun run build      # 프로덕션 빌드
bun run start      # 빌드 결과 실행 (먼저 build 필요)
bun run lint       # ESLint
bun run typecheck  # tsc --noEmit
bun run test       # Vitest 테스트 1회 실행
bun run test:watch # Vitest 감시 모드
bun run format     # Prettier 포맷팅 (모든 .ts/.tsx 파일을 직접 수정)
```

> `bun run format`은 파일을 바로 고칩니다. 실행 후에는 `git status`로 의도하지 않은 변경이 없는지 확인하세요. Windows에서는 줄바꿈(LF/CRLF) 차이로 많은 파일이 바뀐 것처럼 보일 수 있습니다.
## 레슨별 시작 브랜치

레슨마다 시작 시점의 코드를 `lesson/<레슨 이름>` 브랜치로 제공합니다. 레슨 본문이 안내하는 브랜치로 바꾼 뒤 따라가세요.

```shell
git checkout lesson/claude-md
```

## 컴포넌트 추가

shadcn/ui 컴포넌트는 다음과 같이 추가합니다.

```bash
bunx --bun shadcn@latest add button
```

`components/ui` 디렉토리에 컴포넌트가 추가됩니다.

## 컴포넌트 사용

```tsx
import { Button } from "@/components/ui/button";
```
