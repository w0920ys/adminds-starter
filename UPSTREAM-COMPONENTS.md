# adminds 업스트림 반영 대상 — 모먹지 애널리틱스 대시보드에서 나온 신규 컴포넌트

모먹지 애널리틱스 대시보드(별도 저장소 `momeokji-admin`)를 만들며 adminds
원본 레지스트리(`https://adminds.vercel.app`)에 없던 컴포넌트 10개가 필요해
져서, adminds의 기존 26개와 **같은 컨벤션**(flat 파일, `data-slot` 속성, cva
variant, 토큰 기반 색상, 범용 props — 대시보드 고유의 데이터 모양에 묶이지
않음)으로 만들었다.

**지금 상태(중요)**: 이 10개는 두 곳에 물리적으로 존재한다.
- **이 저장소(`adminds-starter`)의 `src/components/ui/`** — 소스 그대로 남아있지만
  `App.tsx`(컴포넌트 검토 페이지)는 아직 이걸 보여주지 않는다. adminds가
  "다음 서비스도 쓰는" 컴포넌트 라이브러리 역할을 하도록, 실제 대시보드
  코드에서 분리해 여기 남겨둔 것.
- **`momeokji-admin` 저장소** — 실제로 이 10개를 **쓰고 있는** 곳. 대시보드가
  로컬 카피로 클론해 간 상태(shadcn 컨벤션대로 npm 패키지가 아니라 소스로
  복사됨).

**이 문서의 용도**: adminds 본체(디자인 시스템) 레지스트리에 이 10개를 정식
반영할 때 참고할 스펙. 반영 후에는 `momeokji-admin`에서 로컬 구현을 지우고
`npx shadcn@latest add https://adminds.vercel.app/r/<name>.json --overwrite`
로 정식 버전으로 교체한다(momeokji-admin의 README "디자인 시스템 갱신 받기"
절차 그대로) — 이 저장소(`adminds-starter`) 쪽 소스는 반영의 원본이므로 그대로 둔다.

---

## 반영 순서 제안

1. **차트 스캐폴드**(`chart.tsx`) — 나머지 5개 차트가 이걸 딛고 서므로 반드시 먼저.
2. **StatCard·TrendBadge** — 의존성 없고 범용성 가장 높음.
3. **AppShell·PageHeader** — 레이아웃 골격, 두 번째로 범용적.
4. **차트 5종**(Line/BarHorizontal/BarVertical/Funnel/Donut) — 순서 무관, 스캐폴드만 있으면 됨.

## 새로 필요한 의존성

| 패키지 | 용도 | 비고 |
|---|---|---|
| `recharts` (^3.10) | 차트 6개 전부의 렌더링 엔진 | adminds `package.json`엔 없음 — devDependency 아니라 **dependency**로 추가 |

## 토큰 — `chart-tokens.css` → `tokens.css` 병합 필요

지금은 앱 레벨(`src/styles/chart-tokens.css`)에 분리돼 있다. 업스트림에서는
`tokens.css` 본체에 합치는 게 자연스럽다. 값 자체는 이미 검증됐으니 **그대로
복사**하면 된다 — dataviz 스킬의 `validate_palette.js`로 라이트 표면(#fff)과
다크 표면(oklch .205) 각각에서 6항목(명도대·채도하한·CVD분리·정상시각
하한·대비) 전부 통과시킨 값이다.

```css
:root {
  --chart-1: #4f46e5; /* indigo — 주 계열 */
  --chart-2: #0d9488; /* teal */
  --chart-3: #ea580c; /* orange */
  --chart-4: #db2777; /* pink */
  --chart-5: #65a30d; /* lime */
  --chart-6: #7c3aed; /* violet */
}
.dark {
  --chart-1: #6366f1;
  --chart-2: #0d9488;
  --chart-3: #ea580c;
  --chart-4: #db2777;
  --chart-5: #65a30d;
  --chart-6: #8b5cf6;
}
```

⚠️ **`@theme inline`으로 감싸지 말 것.** 처음엔 `tokens.css`의 다른 색처럼
`@theme inline { --color-chart-N: var(--chart-N); }`로 재노출했는데,
Tailwind v4가 **유틸리티 클래스(`bg-chart-2` 등)로 실제로 쓰이지 않는
`@theme inline` 토큰은 최종 CSS에서 트리셰이킹**해버렸다 — `--chart-1`·
`--chart-6`만 우연히 다른 경로로 살아남고 2~5번이 통째로 빠져 시리즈
절반이 무색으로 렌더된 사고를 겪었다(원인 규명 과정은 각 차트 파일 상단
주석 및 `chart-tokens.css` 참고). 그래서 컴포넌트들은 원시 `--chart-N`을
**직접** `var(--chart-N)`으로 참조한다. `--color-chart-N` 매핑은 나중에
누군가 `bg-chart-N` 유틸리티 클래스를 쓰고 싶을 때를 위해 별도로 남겨두는
것만 안전하다 — 컴포넌트 코드가 그걸 참조하게 하지 말 것.

---

## 1. Chart 스캐폴드 — `chart.tsx`

**분류**: 차트 기반(다른 5개가 의존)
**의존**: `recharts`, `cn`

shadcn/ui의 `chart` 레지스트리 컴포넌트와 같은 골격. `ChartContainer`가
"어떤 데이터 키가 어떤 라벨·색을 갖는지"(`config`)를 Context로 내려보내고,
`ChartTooltipContent`·`ChartLegendContent`가 그대로 읽는다.

```ts
type ChartConfig = {
  [key: string]: {
    label?: React.ReactNode
    icon?: React.ComponentType<{ className?: string }>
  } & ({ color?: string; theme?: never } | { color?: never; theme: Record<'light'|'dark', string> })
}

function ChartContainer(props: React.ComponentProps<'div'> & {
  config: ChartConfig
  children: ComponentProps<typeof ResponsiveContainer>['children']
}): JSX.Element

function ChartTooltipContent(props: {
  active?: boolean
  payload?: Array<{ dataKey?: string; name?: string; value?: number|string; color?: string }>
  label?: React.ReactNode
  indicator?: 'dot' | 'line'   // 기본 'dot'
  hideLabel?: boolean
  valueFormatter?: (value: number) => string
}): JSX.Element | null

function ChartLegendContent(props: {
  payload?: Array<{ value?: string; color?: string; dataKey?: string }>
}): JSX.Element | null

const ChartTooltip = Recharts.Tooltip   // re-export
const ChartLegend = Recharts.Legend     // re-export
function useChart(): { config: ChartConfig }  // ChartContainer 밖에서 쓰면 throw
```

**설계 결정**
- 색은 문자열로 박지 않고 **CSS 변수**로 주입(`<style>` 태그로
  `[data-chart="id"] { --color-키: 값 }` 생성) — 다크모드 전환이 컴포넌트
  하나에서 해결됨.
- `ChartTooltipContent`는 `popover`/`popover-foreground` 토큰으로 그려 다른
  팝업류(Tooltip·DropdownMenu)와 시각적으로 통일.
- 2개 이상 시리즈엔 `ChartLegendContent`를 항상 붙인다(dataviz 원칙: 색만으로
  식별하게 두지 않음) — 아래 5종 각각이 이 규칙을 스스로 지킨다.

---

## 2. ChartLine — `chart-line.tsx`

**분류**: 차트 · **의존**: 1번

다계열 시간축 추세선. 유입 추세·리텐션 곡선·바이럴 추세 등에 씀.

```ts
interface LineChartSeries { key: string; label: string }

function ChartLine(props: {
  data: Array<Record<string, string|number>>
  series: LineChartSeries[]
  xKey?: string          // 기본 'date' — 아래 "실패 모드" 참고
  height?: number        // 기본 240
  valueFormatter?: (v: number) => string
  yDomain?: [number|'auto', number|'auto']
}): JSX.Element
```

**색 배정**: `series` 배열의 등장 순서대로 `--chart-1..6`을 고정 배정(순환 안
함, 9번째부턴 호출부가 "기타"로 접어야 함).

⚠️ **실패 모드 기록** — `xKey` 기본값을 원래 `'x'`로 뒀다가, 실제 데이터가
`date` 필드를 쓰는데 안 맞아 **XAxis 도메인이 비어 Line이 점 하나도 못 그리고
조용히 사라지는** 버그를 겪었다(축·범례는 정상 렌더되는데 곡선만 없어서
겉보기엔 "차트가 비었나" 싶은 형태로 드러남 — 오탐하기 쉬움). recharts는
`dataKey`가 실제 데이터에 없으면 카테고리 축 도메인 자체를 빈 것으로 계산해
버린다. 그래서 기본값을 시간축 데이터가 거의 항상 쓰는 `'date'`로 바꿨다.
**업스트림에서도 이 기본값을 유지하고, 이 실패 모드를 컴포넌트 주석에
남겨둘 것** — 다음 사람이 같은 실수를 반복하지 않도록.

---

## 3. ChartBarHorizontal — `chart-bar-horizontal.tsx`

**분류**: 차트 · **의존**: 1번

가로 막대 — 항목 이름이 길거나 개수가 적어 순위 비교가 목적일 때.

```ts
interface HBarDatum { label: string; value: number }

function ChartBarHorizontal(props: {
  data: HBarDatum[]
  height?: number         // 기본 220
  valueFormatter?: (v: number) => string
  perItemColor?: boolean  // true면 항목마다 --chart-1..6 순서 배정, false(기본)면 단색(--chart-1)
}): JSX.Element
```

---

## 4. ChartBarVertical — `chart-bar-vertical.tsx`

**분류**: 차트 · **의존**: 1번

세로 막대 — 짧은 카테고리 라벨의 분포(히스토그램)에 씀. 순서가 있는 구간을
좌→우로 읽는 게 자연스러운 경우(예: "1회","2회",...).

```ts
interface VBarDatum { label: string; value: number }

function ChartBarVertical(props: {
  data: VBarDatum[]
  height?: number   // 기본 220
  valueFormatter?: (v: number) => string
}): JSX.Element
```

단일 계열 고정(`--chart-1`) — 여러 계열 세로 막대가 필요해지면 별도 variant로
확장.

---

## 5. ChartFunnel — `chart-funnel.tsx` ⭐ (Mixpanel류 제품 애널리틱스 패턴)

**분류**: 차트 · **의존**: 1번

단계별 감소 퍼널. **핵심 설계 원칙**: "전체 대비 몇 %가 남았나"가 아니라
**"바로 직전 단계에서 몇 %가 넘어왔나"**를 1차 정보로 보여준다 — Mixpanel·
Amplitude 등 제품 애널리틱스 퍼널의 표준 관례. 초반 단계는 母수가 커서
전체-대비 %가 낮게 나오는 게 당연하고, 실제로 봐야 할 신호는 각 전환
지점에서 얼마나 새는가이기 때문.

```ts
interface FunnelStepDatum { step: string; value: number }

function ChartFunnel(props: {
  data: FunnelStepDatum[]   // 순서대로 1단계, 2단계, ...
  height?: number           // 기본 240
  valueFormatter?: (v: number) => string
}): JSX.Element
```

**렌더 구성**
- 차트 위에 **전체 전환율** 한 줄(`처음 단계 → 마지막 단계` 전체 대비 %) —
  Mixpanel 퍼널 패널 상단의 "X% 전체 전환"과 같은 자리.
- 트라페조이드(사다리꼴) 도형 안 라벨: 1단계는 값만(기준이라 %가 없음),
  2단계부터는 `값 · 이전 대비 N%`.

**구현 메모**: recharts `LabelList`의 `formatter` prop은 값만 받고 인덱스를
안 줘서 "직전 단계 대비"를 계산할 수 없다 — `content` 렌더 함수로 바꿔
`index`를 받아 `data[index-1]`과 직접 비교해야 한다(`formatter`를 쓰면 이
컴포넌트의 존재 이유인 단계-대-단계 비교 자체가 불가능해짐 — 업스트림에서
리팩터링할 때 절대 `formatter`로 되돌리지 말 것).

---

## 6. ChartDonut — `chart-donut.tsx`

**분류**: 차트 · **의존**: 1번, `formatNumber`(수치 포맷 — adminds에 없으면
같이 반영하거나 호출부에서 주입받는 형태로 바꿀 것)

도넛 + 옆 범례. 조각 각도만으로 비율을 비교하게 두지 않고 값·백분율을
범례에 직접 적는다.

```ts
interface DonutDatum { label: string; value: number }

function ChartDonut(props: {
  data: DonutDatum[]
  height?: number   // 기본 200 (원형 지름)
}): JSX.Element
```

⚠️ **실패 모드 기록** — 범례 한 줄에 `라벨 + 값 + 비율`을 다 넣으려 했다가,
좁은 3분할 그리드 카드 안에서는 `값+비율` 텍스트만으로도 이미 남는 폭이
부족해져(`"1,840 · 39.4%"` ≈ 86px인데 실제 남는 폭 74px) `flex-1`로 남은
공간을 채우던 라벨이 **0px까지 찌그러져 통째로 사라지는** 버그를 겪었다.
지금은 **라벨을 한 줄 전체(위)**, **값·비율을 보조 줄(아래, 들여쓰기)**로
나눠 폭이 아무리 좁아도 라벨이 항상 자기 줄을 온전히 쓴다. 라벨은
`truncate`로 말줄임 처리(글자 단위 줄바꿈 방지). **업스트림에서도 이
2줄 구조를 유지할 것** — 한 줄로 되돌리면 좁은 카드에서 같은 버그가 재현됨.

---

## 7. StatCard — `stat-card.tsx`

**분류**: 부가 · **의존**: `Card`/`CardContent`, `Tooltip`/`TooltipTrigger`/`TooltipContent`, 8번(TrendBadge), `lucide-react`(Info)

KPI 타일 — "라벨 + 큰 숫자 + 증감" 조합. 관리자 대시보드 어디에나 반복되는
패턴이라 `Card`로 매번 손으로 짜지 않도록 승격.

```ts
function StatCard(props: {
  label: string
  value: string            // 이미 포맷된 문자열 — 단위(₩,%,만 단위 등)는 호출부 책임
  deltaPct?: number
  higherIsBetter?: boolean // 기본 true. 증가가 나쁜 지표(예: 이탈률)는 false
  hint?: string            // 있으면 라벨 옆에 (i) 툴팁 아이콘
}): JSX.Element
```

**주의**: 호출부에서 `TooltipProvider`로 트리를 감싸지 않으면 `hint`가 있을 때
런타임 에러(`Tooltip must be used within TooltipProvider`)가 난다 — Toast와
같은 종류의 "조용히 안 열리는" 게 아니라 **throw**한다. 문서화 필요.

---

## 8. TrendBadge — `trend-badge.tsx`

**분류**: 부가 · **의존**: `lucide-react`(ArrowUpRight/ArrowDownRight)

증감률 화살표+방향색 배지. StatCard와 표 셀(예: 기능 채택 리프트) 양쪽에서
재사용되길래 독립 컴포넌트로 뺐다.

```ts
function TrendBadge(props: {
  deltaPct: number
  higherIsBetter?: boolean  // 기본 true
}): JSX.Element
```

색만으로 좋고 나쁨을 말하지 않는다 — 화살표 아이콘과 색이 항상 같이 붙는다
(dataviz: 상태는 아이콘+라벨 동반).

---

## 9. AppShell — `app-shell.tsx`

**분류**: 부가 · **의존**: `cn`

사이드바 + 모바일 상단바 반응형 레이아웃 셸. adminds에 앱셸/사이드바가
없어 새로 추가.

```ts
interface AppShellNavItem { id: string; label: string; icon?: React.ComponentType<{className?:string}> }

function AppShell(props: {
  brand: React.ReactNode
  nav: AppShellNavItem[]
  activeId?: string
  onNavigate?: (id: string) => void
  actions?: React.ReactNode   // 사이드바 하단(md 이상) / 상단바 우측(모바일)
  children: React.ReactNode
}): JSX.Element
```

**레이아웃**: `md` 이상 — 좌측 고정 폭(`md:w-56`) 사이드바 + 우측 `main`이
**독립적으로 스크롤**. `md` 미만 — 상단 바 + 가로 스크롤 내비 필(pill), 페이지
전체가 자연스럽게 스크롤(별도 오버레이·Dialog 없음, YAGNI).

⚠️ **실패 모드 기록** — 처음엔 루트에 `min-h-svh`를 썼는데, 그러면 콘텐츠가
넘칠 때 **셸 자체가 그만큼 늘어나 버려** `main`이 "넘칠 일 없는 상자"가
되고 `overflow-y-auto`가 죽는다(사이드바 네비를 눌러도 `main.scrollTop`이
0에 고정되는 형태로 드러남 — DOM엔 정상 존재하는데 화면만 안 움직여서
원인 파악에 가장 오래 걸린 버그였다). `md:h-svh`로 **md 이상에서만** 뷰포트
높이로 못 박아야 `main`의 `overflow-y-auto`가 실제 경계를 갖는다. `main`에는
`min-h-0`도 필요(행 방향 flex 안에서 flex item이 콘텐츠보다 작아지길 거부하는
기본값 방지). **업스트림에서 반드시 `md:h-svh` + `min-h-0`를 유지할 것** —
`min-h-svh`로 되돌리면 네비게이션이 조용히 고장난다(콘솔 에러도 없음).

---

## 10. PageHeader — `page-header.tsx`

**분류**: 부가 · **의존**: 없음(액션 슬롯에 기존 `Tabs` 등을 끼워 씀)

페이지 상단 타이틀 영역.

```ts
function PageHeader(props: {
  title: string
  description?: string
  actions?: React.ReactNode   // 예: 기간 선택 Tabs
}): JSX.Element
```

---

## 로컬 → 정식 교체 체크리스트 (업스트림 반영 후, `momeokji-admin` 저장소에서 진행)

- [ ] `npx shadcn@latest add https://adminds.vercel.app/r/<name>.json --overwrite` 10회(또는 일괄)
- [ ] `src/styles/chart-tokens.css` 삭제, `tokens.css`가 정식으로 `--chart-1..6`을 포함하는지 확인
- [ ] `src/lib/metrics/*`, `src/lib/format.ts`, `src/lib/auth.tsx`, `src/lib/supabase.ts`,
      `src/lib/alerts.ts`, `src/lib/design-system.ts`, `src/pages/*`는 momeokji-admin
      고유 코드이므로 **교체 대상 아님** — 그대로 둠
- [ ] `App.tsx`가 새 임포트 경로로도 그대로 빌드되는지(`npm run build`) 확인
- [ ] 브라우저로 홈/설정 포함 전 섹션 재검증(라이트/다크, 데스크톱/모바일, 사이드바 내비 스크롤) — 특히 위에 적어둔 3개 실패 모드(ChartLine xKey, ChartDonut 범례, AppShell 스크롤)가 정식 버전에서 재발하지 않는지
- [ ] 이 저장소(`adminds-starter`)의 `src/components/ui/` 로컬 소스도 레지스트리 정식
      버전으로 갱신(원본이 곧 이 소스이므로, 반영 PR/커밋 자체가 이 작업)
