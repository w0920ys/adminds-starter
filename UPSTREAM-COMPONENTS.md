# adminds 업스트림 반영 대상 — 남은 로컬 전용 컴포넌트

모먹지 애널리틱스 대시보드(별도 저장소 `momeokji-admin`)를 만들며 adminds
원본 레지스트리(`https://adminds.vercel.app`)에 없던 컴포넌트가 필요해서
adminds의 기존 컴포넌트와 **같은 컨벤션**(flat 파일, `data-slot` 속성, cva
variant, 토큰 기반 색상, 범용 props)으로 만들었다.

**2026-08-30 갱신**: 처음엔 10개였지만, 그중 상당수가 이미 정식 레지스트리에
반영됐다 — `chart.tsx`(스캐폴드) · `chart-line.tsx` · `--chart-1..6` 토큰
팔레트가 지금 `adminds.vercel.app`의 정식 컴포넌트/토큰이고, 이 저장소도
그 정식 버전으로 동기화 완료했다(아래 "이미 반영됨" 참고). 정식 차트
패밀리도 6종(area/bar/line/pie/radar/radial)으로 늘어 로컬 bar-horizontal·
bar-vertical·donut은 각각 `chart-bar.tsx`(orientation="bars")·
`chart-bar.tsx`(orientation="columns")·`chart-pie.tsx`(variant="donut")로
대체되며 삭제했다. **남은 로컬 전용 컴포넌트는 5개뿐**이다.

**지금 상태**: 아래 5개는 두 곳에 물리적으로 존재한다.
- **이 저장소(`adminds-starter`)의 `src/components/ui/`** — 소스 그대로 남아있지만
  `App.tsx`(컴포넌트 검토 페이지)는 아직 이걸 보여주지 않는다. adminds가
  "다음 서비스도 쓰는" 컴포넌트 라이브러리 역할을 하도록, 실제 대시보드
  코드에서 분리해 여기 남겨둔 것.
- **`momeokji-admin` 저장소** — 실제로 이걸 **쓰고 있는** 곳. 대시보드가
  로컬 카피로 클론해 간 상태(shadcn 컨벤션대로 npm 패키지가 아니라 소스로
  복사됨).

**이 문서의 용도**: adminds 본체(디자인 시스템) 레지스트리에 남은 5개를 정식
반영할 때 참고할 스펙. 반영 후에는 `momeokji-admin`에서 로컬 구현을 지우고
`npx shadcn@latest add https://adminds.vercel.app/r/<name>.json --overwrite`
로 정식 버전으로 교체한다(momeokji-admin의 README "디자인 시스템 갱신 받기"
절차 그대로) — 이 저장소(`adminds-starter`) 쪽 소스는 반영의 원본이므로 그대로 둔다.

---

## 이미 반영됨 (더 이상 로컬 전용 아님)

| 항목 | 상태 |
|---|---|
| `chart.tsx`(스캐폴드: `ChartContainer`/`ChartTooltip`/`ChartLegend`) | 정식 레지스트리 컴포넌트. 동기화 완료 |
| `chart-line.tsx` | 정식 레지스트리 컴포넌트(자체 `<Card>` 포함, `title`/`description`은 문자열). 동기화 완료 |
| `chart-bar.tsx` | 정식 레지스트리 신설 — `orientation: 'columns'\|'bars'`, `stacked?`로 구 bar-horizontal/bar-vertical 대체 |
| `chart-pie.tsx` | 정식 레지스트리 신설 — `variant: 'pie'\|'donut'`로 구 donut 대체 |
| `chart-area.tsx`/`chart-radar.tsx`/`chart-radial.tsx` | 정식 레지스트리 신설(이 프로젝트가 직접 필요로 하진 않지만 6종 패밀리 완전성을 위해 함께 동기화) |
| `--chart-1..6` 팔레트 + `@theme inline` 매핑 | `tokens.css` 본체에 정식 반영됨(주석에 momeokji-admin 언급 — 이 프로젝트에서 검증된 값이 그대로 올라감). 별도 `chart-tokens.css` 파일은 삭제 |
| `sheet.tsx` | 정식 레지스트리 컴포넌트(4방향 + `size` variant). 로컬 초안 없이 바로 정식 버전 사용 |

삭제된 로컬 파일: `chart-bar-horizontal.tsx`, `chart-bar-vertical.tsx`, `chart-donut.tsx`, `chart-view-select.tsx`(정식 컴포넌트로 대체돼 더 이상 필요 없음).

## 남은 로컬 전용 컴포넌트 (5개)

### 왜 아직 로컬인가

- **`chart-funnel.tsx`** — 정식 6종 차트 패밀리(area/bar/line/pie/radar/radial)에
  퍼널 타입이 없다. 룰렛 세션→스핀→확정 단계별 감소를 보여주는 데 필수라
  직접 구현. `chart.tsx`(정식) 기반으로 같은 컨벤션을 따름 — `ChartTooltipContent`가
  `valueFormatter` 대신 `formatter`를 받는 새 API로 바뀌면서 툴팁 커스터마이징
  한 줄만 조정(도형 위 라벨은 자체 `LabelList` content 함수가 그대로 담당).
- **`card.tsx`** — 정식 레지스트리 버전은 `grid-cols-[1fr_auto]`를 무조건
  적용해 `CardAction`이 없는 좁은 카드에서 제목이 한 글자씩 줄바꿈되는
  버그가 있다. 로컬은 `has-[[data-slot=card-action]]:grid-cols-[1fr_auto]`로
  고쳐놓은 상태 — **아직 업스트림에 반영 안 됨**, 그래서 동기화 때 이 파일만
  덮어쓰지 않고 로컬 수정을 유지.
- **`table.tsx`** — 좁은 화면에서 표가 가로로 넘칠 때 스크롤 가장자리에
  희미한 페이드 마스크를 넣는 기능이 로컬에만 있다(정식 버전엔 없음).
  **아직 업스트림에 반영 안 됨**.
- **`stat-card.tsx`** — KPI 타일(라벨+큰 숫자+증감배지+설명 툴팁). adminds
  범용 레지스트리엔 없는 관리자 대시보드 패턴이라 신설.
- **`trend-badge.tsx`** — 증감률 화살표+방향색 배지. StatCard와 표 셀 양쪽에서
  재사용되길래 독립 컴포넌트로 분리.
- **`app-shell.tsx`** — 사이드바(데스크톱) + 햄버거·슬라이드 Sheet 메뉴(모바일)
  반응형 레이아웃 셸. adminds에 앱셸/사이드바가 없어 신설. 모바일 내비는
  정식 `sheet.tsx` 위에 구성.
- **`page-header.tsx`** — 페이지 상단 타이틀+설명+우측 액션 슬롯.

`metric-info-button.tsx`·`component-preview-frame.tsx`는 이 목록에 없다 —
둘 다 `momeokji-admin`에만 존재하는 그 대시보드 고유 코드(각각 "이 지표가
PostHog에서 어떻게 집계되는가" 설명 버튼, 컴포넌트 검토 iframe)라 애초에
이 저장소로 벤더링한 적이 없다.

---

## 1. ChartFunnel — `chart-funnel.tsx`

**분류**: 차트 · **의존**: 정식 `chart.tsx`(`ChartContainer`/`ChartTooltip`/`ChartTooltipContent`), `recharts`

단계별 감소를 보여주는 퍼널 — Mixpanel 류 제품 애널리틱스 퍼널과 같은
방식으로 읽는다. 핵심은 "전체 대비 몇 %가 남았나"가 아니라 "바로 직전
단계에서 몇 %가 넘어왔나"다. 도형 안 라벨은 직전 단계 대비 전환율을
1차로 보여주고(첫 단계는 기준이라 값만), 위에 처음→끝 전체 전환율을
한 줄로 따로 둔다.

```ts
interface FunnelStepDatum { step: string; value: number }

function ChartFunnel(props: {
  data: FunnelStepDatum[]
  height?: number          // 기본 240
  valueFormatter?: (v: number) => string
}): JSX.Element
```

정식 6종 차트 패밀리에 퍼널이 추가되면 이 파일은 바로 은퇴 대상.

---

## 2. Card / Table — 로컬 수정판 유지 (신설 아님, 업스트림 미반영 버그 픽스)

`card.tsx`와 `table.tsx`는 정식 레지스트리 컴포넌트를 **베이스로 그대로
쓰되**, 아래 두 지점만 로컬에서 고쳐서 유지한다. 동기화 스크립트/절차는
이 두 파일을 절대 `--overwrite`하지 말 것.

**Card** — `CardHeader`의 그리드 컬럼이 무조건 `grid-cols-[1fr_auto]`면
`CardAction`이 없는 좁은 카드에서 제목이 글자 단위로 줄바꿈된다. 로컬은
`has-[[data-slot=card-action]]:grid-cols-[1fr_auto]`로 조건부 적용.

**Table** — 좁은 화면에서 표가 가로로 넘칠 때 스크롤 가능함을 알리는
페이드 마스크(`mask-image` 그라디언트)를 컨테이너 좌우에 추가. 정식
버전엔 없음.

---

## 3. StatCard — `stat-card.tsx`

**분류**: 부가 · **의존**: `Card`/`CardContent`, `Tooltip`/`TooltipTrigger`/`TooltipContent`, TrendBadge, `lucide-react`(Info)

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
런타임 에러(`Tooltip must be used within TooltipProvider`)가 난다 — throw한다.
문서화 필요.

---

## 4. TrendBadge — `trend-badge.tsx`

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

## 5. AppShell — `app-shell.tsx`

**분류**: 부가 · **의존**: `cn`, 정식 `sheet.tsx`(모바일 내비), `Button`

사이드바 + 모바일 햄버거·슬라이드 메뉴 반응형 레이아웃 셸. adminds에
앱셸/사이드바가 없어 새로 추가.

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
**독립적으로 스크롤**. `md` 미만 — 상단 바 + 햄버거 버튼이 정식 `Sheet`(좌측,
`size="sm"`)를 열어 세로 내비 목록을 보여줌 — 예전엔 가로 스크롤 pill
목록이었으나, 항목이 많아지자 불편하다는 피드백을 받아 Sheet 방식으로
교체했다. 페이지 자체는 자연스럽게 문서 스크롤(별도 오버레이 없음, YAGNI).

⚠️ **실패 모드 기록** — 처음엔 루트에 `min-h-svh`를 썼는데, 그러면 콘텐츠가
넘칠 때 **셸 자체가 그만큼 늘어나 버려** `main`이 "넘칠 일 없는 상자"가
되고 `overflow-y-auto`가 죽는다(사이드바 네비를 눌러도 `main.scrollTop`이
0에 고정되는 형태로 드러남). `md:h-svh`로 **md 이상에서만** 뷰포트 높이로
못 박아야 `main`의 `overflow-y-auto`가 실제 경계를 갖는다. `main`에는
`min-h-0`도 필요(행 방향 flex 안에서 flex item이 콘텐츠보다 작아지길 거부하는
기본값 방지). **업스트림에서 반드시 `md:h-svh` + `min-h-0`를 유지할 것** —
`min-h-svh`로 되돌리면 네비게이션이 조용히 고장난다(콘솔 에러도 없음).

---

## 6. PageHeader — `page-header.tsx`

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

## 로컬 → 정식 교체 체크리스트 (남은 5개 업스트림 반영 후, `momeokji-admin` 저장소에서 진행)

- [ ] `npx shadcn@latest add https://adminds.vercel.app/r/<name>.json --overwrite`
- [ ] `card.tsx`/`table.tsx`는 로컬 수정(has-[] 조건부 그리드, 스크롤 페이드 마스크)이
      정식 버전에 반영됐는지 먼저 diff로 확인 후 교체 — 아니면 로컬 유지
- [ ] `src/lib/metrics/*`, `src/lib/format.ts`, `src/lib/auth.tsx`, `src/lib/supabase.ts`,
      `src/lib/alerts.ts`, `src/lib/design-system.ts`, `src/pages/*`, `src/components/momeokji-charts.tsx`는
      momeokji-admin 고유 코드이므로 **교체 대상 아님** — 그대로 둠
- [ ] `App.tsx`가 새 임포트 경로로도 그대로 빌드되는지(`npm run build`) 확인
- [ ] 브라우저로 홈/설정 포함 전 섹션 재검증(라이트/다크, 데스크톱/모바일, 사이드바 내비 스크롤) —
      특히 위에 적어둔 실패 모드(AppShell 스크롤)가 정식 버전에서 재발하지 않는지
- [ ] 이 저장소(`adminds-starter`)의 `src/components/ui/` 로컬 소스도 레지스트리 정식
      반영분으로 교체하고, 이 문서에서 반영 완료된 항목을 "이미 반영됨" 표로 이동
