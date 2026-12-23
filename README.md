# Admin Design System Starter

어드민 서비스를 새로 시작할 때 쓰는 출발점입니다. Vite + React 19 + TypeScript +
Tailwind v4 위에 어드민 디자인 시스템 컴포넌트 40개를 얹어 둔 템플릿입니다.

이 저장소는 완성된 제품이 아닙니다. `src/App.tsx`는 디자인 시스템이 실제로
동작하는지 눈으로 확인하는 검증 페이지 하나만 담고 있습니다. 새 서비스를
시작할 때는 이 파일의 내용을 지우고 그 자리에 실제 화면을 채웁니다. 라우팅,
인증, API 클라이언트, 상태 관리 같은 것은 이 저장소에 없습니다 — 그것들은
서비스마다 다르므로 여기서 미리 정하지 않습니다.

## 실행

```bash
npm install      # 처음 한 번
npm run dev      # 개발 서버
npm run build    # 타입 체크 후 빌드
npm test         # 단위 테스트(vitest)
npm run lint     # oxlint
```

설치 직후에는 `npm run dev`로 띄운 화면(`src/App.tsx`)에서 컴포넌트가 전부
그려지고 토큰이 정상적으로 풀리는지, 우측 상단의 테마 버튼으로 라이트·다크
둘 다 확인합니다. 확인이 끝나면 그 파일을 지우고 실제 화면을 채웁니다.

## 디자인 시스템은 어디에 있는가

아래 세 디렉터리가 디자인 시스템 그 자체입니다. 나머지(App.tsx, main.tsx)는
이 디렉터리들을 가져다 쓰는 예시일 뿐입니다.

- `src/components/ui/` — 컴포넌트 40개. Radix Primitives 위에 이 시스템의
  variant와 토큰을 입힌 것입니다. 차트(`chart*.tsx` 8개)와 대시보드 조각
  (`app-shell`·`page-header`·`metric-card`·`trend-badge`), `sheet`,
  `password-input`을 뺀 기본 컴포넌트 26개가 `src/App.tsx`에 타일로 나옵니다.
- `src/lib/` — `utils.ts`(`cn` 함수)와 `theme.ts`(라이트·다크 전환 훅),
  `format.ts`(숫자·퍼센트 표기).
- `src/styles/` — `tokens.css`(색상·간격·그림자 등 디자인 토큰)와
  `globals.css`(진입점).

컴포넌트는 클론한 순간부터 여러분의 것입니다. shadcn/ui 계열이 늘 그렇듯
`npm` 패키지가 아니라 소스 코드로 들어와 있으므로, 프로젝트에 맞게 자유롭게
고쳐 씁니다.

## 디자인 시스템 갱신 받기

이 템플릿은 클론하는 순간 복사본입니다. 원본이 바뀌어도 저절로 따라오지 않습니다.
갱신은 레지스트리에서 받습니다.

```bash
npx shadcn@latest add https://adminds.vercel.app/r/table.json --overwrite   # 하나만
npx shadcn@latest add https://adminds.vercel.app/r/tokens.json --overwrite  # 토큰만
```

`components.json`이 이미 맞춰져 있으므로 그대로 돌아갑니다.

받기 전에 한 가지 정하고 시작하세요. **고친 컴포넌트는 갱신을 받으면 덮어써집니다.**
실무에서는 이렇게 갈립니다.

- **토큰은 마음껏 받습니다.** 파일 하나고 서비스가 고칠 일이 거의 없습니다.
- **고친 컴포넌트는 받지 않습니다.** 대신 고친 것을 디자인 시스템 쪽으로 올리는 편이
  낫습니다. 그래야 다음 서비스도 그것을 씁니다.


## Tailwind v4는 선택이 아니다

토큰이 `@theme inline`과 `@custom-variant`(Tailwind v4 문법)로 정의되어
있어 v3로는 동작하지 않습니다. 그리고 `src/styles/globals.css`의 import
순서를 그대로 지킵니다.

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "./tokens.css";
```

`tokens.css`가 `tailwindcss`보다 먼저 오면 다크 모드 변형(`@custom-variant
dark`)과 색상 토큰이 풀리지 않습니다.

## Tooltip과 Toast는 Provider가 있어야 동작한다

`Tooltip`은 트리 어딘가에 `TooltipProvider`가, `Toast`는 `ToastProvider`와
`ToastViewport`가 없으면 열리지 않고 조용히 아무 일도 하지 않습니다. 두
Provider를 앱 트리 최상단에 한 번만 두고, `ToastViewport`도 그 안에 함께
둡니다. `src/App.tsx`에 실제로 동작하는 배치 예시가 있습니다.

## BreadcrumbLink는 라우터를 모른다

`BreadcrumbLink`는 기본이 `<a>`이고 라우터를 알지 못합니다. `asChild`를
켜고 그 자리에 각자 쓰는 라우터의 `Link`(react-router의 `Link`든
`next/link`든)를 넣습니다.

```tsx
<BreadcrumbLink asChild>
  <Link to="/users">사용자 관리</Link>
</BreadcrumbLink>
```

`Button`의 `asChild`와 같은 방식입니다.
