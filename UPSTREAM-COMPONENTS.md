# adminds 업스트림 반영 대상 — 스타터에만 남은 수정

모먹지 애널리틱스 대시보드(별도 저장소 `momeokji-admin`)를 만들며 adminds
원본 레지스트리(`https://adminds.vercel.app`)에 없던 컴포넌트와 버그 픽스가
필요해서, adminds의 기존 컴포넌트와 **같은 컨벤션**(flat 파일, `data-slot` 속성,
cva variant, 토큰 기반 색상, 범용 props)으로 이 저장소에 먼저 만들어 두었다.

**2026-12-17 갱신**: 그때 로컬 전용이던 컴포넌트와 수정은 워크벤치 v0.28.0에서
대부분 정식 레지스트리에 들어갔고, 이 저장소도 그 정식 버전으로 동기화했다(아래
"이미 반영됨" 참고). **아직 스타터에만 있는 것은 두 가지다** — Dialog 스크롤
수정(Card의 `min-w-0` 포함)과 `password-input.tsx`.

**이 문서의 용도**: 남은 두 가지를 adminds 본체 레지스트리에 반영할 때 참고할
스펙이자, 반영되기 전까지 동기화 때 덮어쓰면 안 되는 파일 목록이다.

---

## 이미 반영됨 (더 이상 로컬 전용 아님)

| 항목 | 상태 |
|---|---|
| `chart.tsx`(스캐폴드: `ChartContainer`/`ChartTooltip`/`ChartLegend`) | 정식 레지스트리 컴포넌트. 동기화 완료 |
| `chart-line.tsx`/`chart-bar.tsx`/`chart-pie.tsx`/`chart-radial.tsx` | 정식 레지스트리 컴포넌트. 동기화 완료 |
| `chart-area.tsx`/`chart-radar.tsx` | v0.28.0 정식 버전으로 동기화(계열이 하나면 `fillOpacity` 0.9) |
| `chart-funnel.tsx` | v0.28.0에 정식 반영. API가 바뀌었다 — 자체 `<Card>`를 품고 `title`/`description`/`config`/`categoryKey`/`valueKey`를 받으며, 단계 색은 행마다 `fill`(예: `var(--chart-seq-1)`)로 넘긴다 |
| `stat-card.tsx`/`trend-badge.tsx` | v0.28.0에 정식 반영. 동기화 완료 |
| `app-shell.tsx` | v0.28.0에 정식 반영(모바일은 햄버거 → `Sheet` 세로 목록, `md:h-svh` + `main`의 `min-h-0` 유지). 동기화 완료 |
| `page-header.tsx` | v0.28.0에 정식 반영. 동기화 완료 |
| `card.tsx`의 `has-[[data-slot=card-action]]:grid-cols-[1fr_auto]` | v0.28.0에 정식 반영. 단 이 저장소는 아래 `min-w-0` 때문에 파일 자체는 로컬 판을 유지한다 |
| `table.tsx`의 가로 스크롤 페이드 마스크 | v0.28.0에 정식 반영. 동기화 완료 |
| `sheet.tsx` | 정식 레지스트리 컴포넌트(4방향 + `size` variant) |
| `tokens.css` | v0.28.0 정식 버전으로 동기화(저채도 팔레트, `-subtle`·`-border`, `--chart-1..6`·`--chart-N-subtle`·`--chart-seq-1..6`, 모바일 글자 규칙). 이 저장소만의 예외는 파일 맨 위 주석대로 `html, body { overflow: hidden }`을 뺀 것 하나 |
| `lib/utils.ts` | v0.28.0 정식 버전으로 동기화(`extendTailwindMerge`로 `text-11..48`·`h-control` 계열을 등록). 새 컴포넌트가 `text-12` 같은 숫자 글자 크기를 쓰므로 함께 받아야 한다 |

삭제된 로컬 파일: `chart-bar-horizontal.tsx`, `chart-bar-vertical.tsx`, `chart-donut.tsx`,
`chart-view-select.tsx`(정식 컴포넌트로 대체돼 더 이상 필요 없음).

## 스타터에만 남은 수정 (2가지)

### 1. Dialog 스크롤 수정 — `dialog.tsx` + `card.tsx`

**정식 버전과 다른 점**

- **`dialog.tsx`** — `DialogContent`에 `max-h-[calc(100svh-2rem)] overflow-y-auto
  overflow-x-hidden`을 더했다. 정식 버전은 높이 상한과 스크롤이 없어 화면보다 긴
  다이얼로그의 아래쪽이 잘리고, 바깥 덮개는 `fixed`라 스크롤할 방법이 없다. 헤더와
  푸터를 따로 고정하지 않고 전체를 한 스크롤 컨테이너로 둔다(Sheet와 같은 방식).
  `overflow-x-hidden`은 `overflow-y: auto`가 CSS 스펙상 `overflow-x`까지 `auto`로
  승격시켜, 안에 줄바꿈 없는 텍스트나 좁은 grid 칸이 있으면 가로 스크롤바가 생기는
  것을 막는다.
- **`card.tsx`** — `cardVariants` 기본 클래스에 `min-w-0`을 더했다. Card가
  grid/flex 칸의 자식일 때 기본 `min-width: auto` 때문에 줄바꿈 없는 텍스트가 칸을
  억지로 넓혀 부모 그리드(그리고 다이얼로그)가 가로로 넘치는 것을 막는다. 같은
  수정(`c7bf5f6`)의 짝이라 Dialog와 함께 반영해야 한다.

**동기화 때**: 두 파일은 `--overwrite`로 받지 않는다. `card.tsx`의 주석 중 "원본의
알려진 결함이라 동기화 때마다 has-[] 부분을 다시 넣어야 한다"는 문장은 v0.28.0
이전 기준이다 — 지금 정식 버전에는 has-[]가 들어 있으니, 업스트림에 `min-w-0`이
반영되면 그대로 정식 버전으로 바꾸면 된다.

### 2. PasswordInput — `password-input.tsx`

**분류**: 입력 · **의존**: `Input`/`controlShellVariants`(정식 `input.tsx`), `lucide-react`(Eye/EyeOff)

눈 아이콘으로 평문/마스킹을 토글하는 비밀번호 입력. 로그인·비밀번호 재설정·비밀번호
변경에서 같은 "Input + 우측 토글 버튼" 조합을 반복하지 않도록 승격했다. 정식
레지스트리에는 아직 없다(`/r/password-input.json`이 404).

```ts
type PasswordInputProps = Omit<React.ComponentProps<'input'>, 'type' | 'size'> &
  VariantProps<typeof controlShellVariants>
```

보이기 상태는 내부에서만 관리한다(비제어).

### 참고: `lib/format.ts`

정식 `format.json`은 `formatPercent` 하나만 담는다. 이 저장소의 `format.ts`는 같은
`formatPercent`에 `formatNumber`·`formatCompact`(1.2만 같은 축약)·`formatDelta`를 더
가진 상위 집합이라 덮어쓰지 않는다. 지금 이 저장소 안에서 쓰는 곳은 `ChartFunnel`의
`formatPercent`뿐이고, 나머지 셋은 서비스 화면에서 쓰라고 남겨 둔 것이다.

---

## 동기화 절차 (레지스트리 → 이 저장소)

- [ ] `npx shadcn@latest add https://adminds.vercel.app/r/tokens.json --overwrite`로
      토큰을 받고, `html, body { overflow: hidden }` 블록을 지운 뒤 파일 맨 위 이유
      주석을 다시 넣는다.
- [ ] 컴포넌트는 받기 전에 지금 파일과 레지스트리 파일을 diff로 비교한다. 위 "스타터에만
      남은 수정"에 든 `dialog.tsx`·`card.tsx`·`password-input.tsx`와 `lib/format.ts`는
      정식 버전에 그 수정이 들어갔는지 확인한 뒤에만 바꾼다.
- [ ] `shadcn add`는 `registryDependencies`(`card`·`format`·`tokens` 등)까지
      `--overwrite`로 함께 덮어쓴다. 받은 뒤 `git status`로 확인해 위 파일과
      `tokens.css` 예외를 되돌린다.
- [ ] 레지스트리의 `chart.json`은 `registry:lib` 타입이라 `shadcn add`가
      `src/lib/chart.tsx`에 사본을 새로 만든다. 실제 경로는 `src/components/ui/chart.tsx`
      이므로 그 사본은 지운다.
- [ ] `npm test`, `npm run build`, `npm run lint`를 통과시키고 `npm run dev`로
      `src/App.tsx` 검토 페이지를 라이트·다크 모두 확인한다.
