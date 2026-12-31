# adminds 업스트림 반영 대상 — 스타터에만 남은 수정

모먹지 애널리틱스 대시보드(별도 저장소 `momeokji-admin`)를 만들며 adminds
원본 레지스트리(`https://adminds.vercel.app`)에 없던 컴포넌트와 버그 픽스가
필요해서, adminds의 기존 컴포넌트와 **같은 컨벤션**(flat 파일, `data-slot` 속성,
cva variant, 토큰 기반 색상, 범용 props)으로 이 저장소에 먼저 만들어 두었다.

**2026-12-31 갱신**: 그때 로컬 전용이던 컴포넌트와 수정은 워크벤치 v0.28.0과
v0.30.0에서 모두 정식 레지스트리에 들어갔고, 이 저장소는 지금 v0.33.0 정식 버전으로
동기화되어 있다(아래 "이미 반영됨" 참고). **이제 스타터에만 있는 컴포넌트 수정은 없다.**
남은 차이는 `lib/format.ts`(정식 판의 상위 집합)와 `tokens.css`의 overflow 예외
두 가지뿐이다.

**이 문서의 용도**: 동기화 때 덮어쓰면 안 되는 파일과 예외의 목록이다.

---

## 이미 반영됨 (더 이상 로컬 전용 아님)

| 항목 | 상태 |
|---|---|
| `chart.tsx`(스캐폴드: `ChartContainer`/`ChartTooltip`/`ChartLegend`) | 정식 레지스트리 컴포넌트. 동기화 완료 |
| `chart-line.tsx`/`chart-bar.tsx`/`chart-pie.tsx`/`chart-radial.tsx` | 정식 레지스트리 컴포넌트. 동기화 완료 |
| `chart-area.tsx`/`chart-radar.tsx` | v0.28.0 정식 버전으로 동기화(계열이 하나면 `fillOpacity` 0.9) |
| `chart-funnel.tsx` | v0.28.0에 정식 반영. API가 바뀌었다 — 자체 `<Card>`를 품고 `title`/`description`/`config`/`categoryKey`/`valueKey`를 받으며, 단계 색은 행마다 `fill`(예: `var(--chart-seq-1)`)로 넘긴다 |
| `stat-card.tsx`/`trend-badge.tsx` | v0.28.0에 정식 반영. 동기화 완료. `stat-card.tsx`는 v0.31.0에서 `metric-card.tsx`(`MetricCard`)로 이름이 바뀌었다(옛 이름 별칭 없음) |
| `app-shell.tsx` | v0.28.0에 정식 반영(모바일은 햄버거 → `Sheet` 세로 목록, `md:h-svh` + `main`의 `min-h-0` 유지). 동기화 완료 |
| `page-header.tsx` | v0.28.0에 정식 반영. 동기화 완료 |
| `card.tsx`의 `has-[[data-slot=card-action]]:grid-cols-[1fr_auto]` | v0.28.0에 정식 반영. 동기화 완료 |
| `table.tsx`의 가로 스크롤 페이드 마스크 | v0.28.0에 정식 반영. 동기화 완료 |
| `sheet.tsx` | 정식 레지스트리 컴포넌트(4방향 + `size` variant) |
| `tokens.css` | v0.28.0 정식 버전으로 동기화(저채도 팔레트, `-subtle`·`-border`, `--chart-1..6`·`--chart-N-subtle`·`--chart-seq-1..6`, 모바일 글자 규칙). 이 저장소만의 예외는 파일 맨 위 주석대로 `html, body { overflow: hidden }`을 뺀 것 하나 |
| `lib/utils.ts` | v0.28.0 정식 버전으로 동기화(`extendTailwindMerge`로 `text-11..48`·`h-control` 계열을 등록). 새 컴포넌트가 `text-12` 같은 숫자 글자 크기를 쓰므로 함께 받아야 한다 |
| `dialog.tsx` 스크롤 수정 | v0.30.0에 정식 반영(`max-h-full` + 바깥 그릇 `grid-rows-1`, `overflow-x-hidden`). 정식 판으로 동기화 |
| `card.tsx`의 `min-w-0` | v0.30.0에 정식 반영. 정식 판으로 동기화 |
| `password-input.tsx` | v0.30.0에 정식 반영(`data-slot`, 입력이 disabled면 토글도 막음, 토글 focus 링). 정식 판으로 동기화 |
| `app-shell.tsx`·`table.tsx`·`toast.tsx` | v0.30.0 정식 버전으로 동기화(App Shell 메뉴 그룹과 말줄임 Tooltip, Table 정렬 머리·고정 열 hover·체크박스 가운데·`--table-viewport-width`, Toast 불투명 배경) |
| `tokens.css` 본문 줄바꿈 | v0.30.0 정식 버전으로 동기화(`word-break: keep-all`, `overflow-wrap: anywhere`) |
| `tokens.css` canvas 토큰 | v0.31.0 정식 버전으로 동기화(`--canvas` 라이트 `oklch(0.97 0 0)`, 다크 `oklch(0.145 0 0)`, `--color-canvas`) |
| `app-shell.tsx`·`page-header.tsx` | v0.31.0 정식 버전으로 동기화(셸 바탕 `bg-canvas`, 사이드바와 모바일 상단 바는 `bg-card`, 사이드바 오른쪽 선과 Page Header 아래 선 제거) |
| `card.tsx`·`table.tsx` | v0.31.0 정식 버전으로 동기화(Card `variant="surface"`, 표 고정 칸이 `--table-surface`를 따름, Card surface 안에서 표 바깥선 없음, 머리 행 `bg-surface-raised`) |
| `tooltip.tsx`·`steps.tsx` | v0.31.0 정식 버전으로 동기화(Tooltip 라이트 검정·다크 흰 배경, `showTail`, placement 12가지, Steps `size` sm·default·lg) |
| `metric-card.tsx` | v0.31.0 정식 컴포넌트. `stat-card.tsx`를 지우고 받았다(`variant`를 Card에 넘김) |
| `tokens.css` Text Style | v0.32.0 정식 버전으로 동기화(`text-display-1-semibold`부터 `text-caption-1-semibold`까지 13개 `@utility`, `--font-mono`, Caption 1도 모바일에서 `text-12`처럼 커짐). overflow 예외는 그대로 유지 |
| `lib/utils.ts` Text Style 등록 | v0.32.0 정식 버전으로 동기화(Text Style 13개를 tailwind-merge font-size 그룹에 등록해 색 유틸과 충돌하지 않음) |
| 컴포넌트 글자 클래스 | v0.32.0 정식 버전으로 동기화. 숫자 크기와 `font-*` 조합을 Text Style로 바꾼 32개 파일(accordion, alert, app-shell, avatar, badge, breadcrumb, button, card, chart 계열 8개, description-list, dialog, dropdown-menu, empty-state, input, metric-card, page-header, pagination, select, sheet, steps, table, tabs, toast, tooltip, trend-badge)을 받았다. 이름 변경이나 삭제는 없다 |

| `table.tsx`·`lib/table.ts` | v0.33.0 정식 버전으로 동기화(`sticky`에 `'end'`를 더해 오른쪽 열 고정, 가려진 열이 있으면 고정 열 가장자리에 그림자). `table` 레지스트리 항목이 `src/lib/table.ts`(`stickySide`, `tableFadeMask`, `tableScrollEdges`)를 함께 담아 새로 받았다 |
| `tokens.css` 고정 열 그림자 | v0.33.0 정식 버전으로 동기화(`--sticky-edge`, `--shadow-sticky-edge`, 라이트·다크 `color-scheme`). overflow 예외는 그대로 유지 |
| `button.tsx`·`input.tsx` | v0.33.0 정식 버전으로 동기화(sm 크기 글자가 Button은 `text-label-2-medium`, Input 계열은 `text-body-3-regular`로 14px. 높이는 그대로) |
| `metric-card.tsx` | v0.33.0 정식 버전으로 동기화(`variant` 기본값이 `outlined`에서 `surface`로 바뀜, 좁은 칸에서 증감이 값 아래 줄로 내려감). 흰 면이나 Card 안에 둘 때는 `variant="outlined"`를 넘긴다 |
| `alert.tsx` | v0.33.0 정식 버전으로 동기화(글자 14px, 아이콘과 내용을 Alert가 스스로 묶음, `AlertDescription`은 div, `AlertAction` 새로 더함). Title과 Description을 div로 감싼 기존 호출도 모양이 같다 |
| `app-shell.tsx` | v0.33.0 정식 버전으로 동기화(본문으로 건너뛰기 링크, `layout="header"`) |

삭제된 로컬 파일: `chart-bar-horizontal.tsx`, `chart-bar-vertical.tsx`, `chart-donut.tsx`,
`chart-view-select.tsx`(정식 컴포넌트로 대체돼 더 이상 필요 없음), `stat-card.tsx`(v0.31.0에서
`metric-card.tsx`로 이름이 바뀜).

## 스타터에만 남은 차이 (2가지)

### 1. `lib/format.ts`

정식 `format.json`은 `formatPercent` 하나만 담는다. 이 저장소의 `format.ts`는 같은
`formatPercent`에 `formatNumber`·`formatCompact`(1.2만 같은 축약)·`formatDelta`를 더
가진 상위 집합이라 덮어쓰지 않는다. 지금 이 저장소 안에서 쓰는 곳은 `ChartFunnel`의
`formatPercent`뿐이고, 나머지 셋은 서비스 화면에서 쓰라고 남겨 둔 것이다.

### 2. `tokens.css`의 overflow 예외

정식 판의 `html, body { overflow: hidden }`(AppShell에서 main만 스크롤하게 하는 규칙)을
뺐다. 이 저장소의 `App.tsx`는 AppShell 없이 컴포넌트를 나열한 긴 페이지라 문서가
스크롤해야 한다. 이유는 파일 맨 위 주석에 있다.

---

## 동기화 절차 (레지스트리 → 이 저장소)

- [ ] `npx shadcn@latest add https://adminds.vercel.app/r/tokens.json --overwrite`로
      토큰을 받고, `html, body { overflow: hidden }` 블록을 지운 뒤 파일 맨 위 이유
      주석을 다시 넣는다.
- [ ] 컴포넌트는 받기 전에 지금 파일과 레지스트리 파일을 diff로 비교해 바뀐 것만 받는다.
      `lib/format.ts`는 정식 판이 위 상위 집합을 담기 전까지 받지 않는다.
- [ ] `shadcn add`는 `registryDependencies`(`card`·`format`·`tokens` 등)까지
      `--overwrite`로 함께 덮어쓴다. 받은 뒤 `git status`로 확인해 위 파일과
      `tokens.css` 예외를 되돌린다.
- [ ] 예전 레지스트리의 `chart.json`은 `registry:lib` 타입이라 `src/lib/chart.tsx`에
      사본을 만들었다. v0.30.0부터는 `registry:ui`(`src/components/ui/chart.tsx`)라
      사본이 생기지 않지만, 받은 뒤 `src/lib/chart.tsx`가 생겼으면 지운다.
- [ ] `npm test`, `npm run build`, `npm run lint`를 통과시키고 `npm run dev`로
      `src/App.tsx` 검토 페이지를 라이트·다크 모두 확인한다.
