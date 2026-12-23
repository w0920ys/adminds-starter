import { useState } from 'react'
import {
  Sun,
  Moon,
  Plus,
  Pencil,
  Trash2,
  Settings,
  Bell,
  Info,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Inbox,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

import { useTheme } from '@/lib/theme'
import { cn } from '@/lib/utils'

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
} from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DescriptionList,
  DescriptionItem,
  DescriptionTerm,
  DescriptionDetail,
} from '@/components/ui/description-list'
import {
  Dialog,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu'
import {
  EmptyState,
  EmptyStateIcon,
  EmptyStateTitle,
  EmptyStateDescription,
  EmptyStateAction,
} from '@/components/ui/empty-state'
import { Input } from '@/components/ui/input'
import { Pagination, PaginationContent, PaginationItem, PaginationInfo } from '@/components/ui/pagination'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Steps, Step, StepIndicator, StepLabel, StepDescription } from '@/components/ui/steps'
import { Switch } from '@/components/ui/switch'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { ToastProvider, ToastViewport, Toast, ToastTitle, ToastAction, ToastClose } from '@/components/ui/toast'
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@/components/ui/tooltip'

/*
 * 이 파일이 하는 일은 문서화가 아니라 점검이다. 새 서비스를 시작하는
 * 사람이 클론 직후 이 화면 하나만 보고 기본 컴포넌트 26개가 실제로 그려지고,
 * 토큰이 풀리고, 라이트·다크 두 테마가 맞는지 확인한다. 그래서 각
 * 컴포넌트를 설명하지 않고 그냥 대표적인 쓰임 하나만 놓는다. 이 화면이
 * 필요 없어지면(실제 제품 화면을 채우기 시작하면) 그대로 지운다.
 *
 * 그룹은 원본 시스템의 분류(Actions·Inputs·Navigation·Data Display·
 * Feedback)를 그대로 따른다. 타일 하나가 파일 하나에 대응한다 —
 * src/components/ui의 40개 파일 중 차트(chart*.tsx 8개), 대시보드
 * 조각(app-shell·page-header·metric-card·trend-badge), sheet,
 * password-input 14개를 뺀 기본 컴포넌트 26개가 타일 26개와 맞아떨어진다.
 */

/* 타일 하나의 뼈대. Card를 재사용하지 않는다 — Card 자신도 이 목록에서
 * 검증해야 할 대상이라, 담는 그릇과 담기는 내용물이 같은 컴포넌트면
 * Card가 실제로 그려지는지 구분할 수 없다. */
function DemoTile({ name, wide, children }: { name: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className={cn('flex flex-col gap-4 rounded-lg border p-5', wide && 'lg:col-span-2')}>
      <h3 className="text-sm font-semibold">{name}</h3>
      {children}
    </div>
  )
}

export function App() {
  const { theme, toggle } = useTheme()
  // Toast는 비제어로 두면 트리거를 두 번째 눌렀을 때 재등장을 보장할 수 없다.
  // 제어 상태로 열고 닫아야 실제로 눌러서 뜨는지 매번 확인할 수 있다.
  const [toastOpen, setToastOpen] = useState(false)

  return (
    // TooltipProvider·ToastProvider는 트리 최상단에 둔다. Tooltip과 Toast는
    // 이 두 Provider 없이는 열리지 않고 조용히 아무 일도 하지 않는다.
    <TooltipProvider>
      <ToastProvider>
        <div className="min-h-svh bg-background text-foreground">
          <div className="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-10">
            <header className="flex flex-col gap-4 border-b pb-8 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex max-w-2xl flex-col gap-2">
                <p className="text-sm font-medium text-muted-foreground">Admin Design System Starter</p>
                <h1 className="text-2xl font-semibold">디자인 시스템 검증 페이지</h1>
                <p className="text-sm text-muted-foreground">
                  이 화면은 문서가 아니라 점검 목록입니다. 기본 컴포넌트 26개가 실제로 그려지고 토큰이
                  정상적으로 풀리는지 한 화면에서 확인합니다. 새 서비스를 시작할 때는 이 파일을
                  지우고 그 자리에 실제 화면을 채웁니다.
                </p>
              </div>
              <Button
                variant="outline"
                onClick={toggle}
                aria-label={theme === 'dark' ? '라이트 테마로 전환' : '다크 테마로 전환'}
              >
                {theme === 'dark' ? (
                  <Sun aria-hidden className="size-4" />
                ) : (
                  <Moon aria-hidden className="size-4" />
                )}
                {theme === 'dark' ? '라이트 모드' : '다크 모드'}
              </Button>
            </header>

            {/* Actions */}
            <section className="flex flex-col gap-5">
              <h2 className="text-lg font-semibold">Actions</h2>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <DemoTile name="Button">
                  <div className="flex flex-wrap items-center gap-2">
                    <Button>기본</Button>
                    <Button variant="secondary">보조</Button>
                    <Button variant="outline">외곽선</Button>
                    <Button variant="ghost">고스트</Button>
                    <Button variant="destructive">삭제</Button>
                    <Button variant="link">링크</Button>
                    <Button size="icon" variant="outline" aria-label="설정">
                      <Settings aria-hidden className="size-4" />
                    </Button>
                  </div>
                </DemoTile>

                <DemoTile name="DropdownMenu">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline">
                        <Settings aria-hidden className="size-4" />
                        작업
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuLabel>항목 작업</DropdownMenuLabel>
                      <DropdownMenuItem>
                        <Pencil aria-hidden className="size-4" />
                        수정
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem destructive>
                        <Trash2 aria-hidden className="size-4" />
                        삭제
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </DemoTile>

                <DemoTile name="Dialog">
                  {/* defaultOpen을 두지 않는다 — Radix의 모달 오버레이는 열린 채
                     마운트되면 페이지 전체에 포인터 이벤트 잠금과 aria-hidden을
                     건다. 트리거를 눌러야만 열려야 검증 페이지 자체가 막히지 않는다 */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus aria-hidden className="size-4" />
                        새 항목 만들기
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>새 항목</DialogTitle>
                        <DialogDescription>이 창을 닫으면 입력한 내용은 저장되지 않습니다.</DialogDescription>
                      </DialogHeader>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="demo-dialog-title" className="text-sm font-medium">
                          제목
                        </label>
                        <Input id="demo-dialog-title" placeholder="항목 제목" />
                      </div>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline">취소</Button>
                        </DialogClose>
                        <DialogClose asChild>
                          <Button>만들기</Button>
                        </DialogClose>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </DemoTile>
              </div>
            </section>

            {/* Inputs */}
            <section className="flex flex-col gap-5">
              <h2 className="text-lg font-semibold">Inputs</h2>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <DemoTile name="Input">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="demo-input-name" className="text-sm font-medium">
                      이름
                    </label>
                    <Input id="demo-input-name" placeholder="홍길동" />
                  </div>
                </DemoTile>

                <DemoTile name="Textarea">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="demo-textarea-memo" className="text-sm font-medium">
                      메모
                    </label>
                    <Textarea id="demo-textarea-memo" placeholder="전달할 내용을 입력합니다" />
                  </div>
                </DemoTile>

                <DemoTile name="Checkbox">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <Checkbox id="demo-checkbox-terms" />
                      <label htmlFor="demo-checkbox-terms" className="text-sm">
                        이용약관에 동의합니다
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="demo-checkbox-all" checked="indeterminate" />
                      <label htmlFor="demo-checkbox-all" className="text-sm">
                        전체 선택
                      </label>
                    </div>
                  </div>
                </DemoTile>

                <DemoTile name="Radio">
                  <div className="flex flex-col gap-3">
                    <span className="text-sm font-medium">알림 수신 방법</span>
                    <RadioGroup defaultValue="email" aria-label="알림 수신 방법">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="email" id="demo-radio-email" />
                        <label htmlFor="demo-radio-email" className="text-sm">
                          이메일
                        </label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="sms" id="demo-radio-sms" />
                        <label htmlFor="demo-radio-sms" className="text-sm">
                          문자 메시지
                        </label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="push" id="demo-radio-push" />
                        <label htmlFor="demo-radio-push" className="text-sm">
                          푸시 알림
                        </label>
                      </div>
                    </RadioGroup>
                  </div>
                </DemoTile>

                <DemoTile name="Switch">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <Switch id="demo-switch-notify" defaultChecked />
                      <label htmlFor="demo-switch-notify" className="text-sm">
                        알림 받기
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch id="demo-switch-sync" pending defaultChecked />
                      <label htmlFor="demo-switch-sync" className="text-sm">
                        동기화 중
                      </label>
                    </div>
                  </div>
                </DemoTile>

                <DemoTile name="Select">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="demo-select-status" className="text-sm font-medium">
                      상태
                    </label>
                    <Select defaultValue="active">
                      <SelectTrigger id="demo-select-status">
                        <SelectValue placeholder="상태 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">활성</SelectItem>
                        <SelectItem value="pending">대기</SelectItem>
                        <SelectItem value="blocked">차단</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </DemoTile>
              </div>
            </section>

            {/* Navigation */}
            <section className="flex flex-col gap-5">
              <h2 className="text-lg font-semibold">Navigation</h2>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <DemoTile name="Tabs">
                  <Tabs defaultValue="overview">
                    <TabsList>
                      <TabsTrigger value="overview">개요</TabsTrigger>
                      <TabsTrigger value="members">멤버</TabsTrigger>
                      <TabsTrigger value="settings">설정</TabsTrigger>
                    </TabsList>
                    <TabsContent value="overview">최근 활동과 요약 지표를 보여줍니다.</TabsContent>
                    <TabsContent value="members">이 워크스페이스에 속한 사용자 목록입니다.</TabsContent>
                    <TabsContent value="settings">알림과 권한을 설정합니다.</TabsContent>
                  </Tabs>
                </DemoTile>

                <DemoTile name="Breadcrumb">
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink href="#">홈</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbEllipsis />
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbLink href="#">사용자 관리</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbPage>김도윤</BreadcrumbPage>
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>
                </DemoTile>

                <DemoTile name="Pagination" wide>
                  <Pagination>
                    <PaginationInfo>총 42개 항목 중 21~30번째를 보여줍니다.</PaginationInfo>
                    <div className="flex items-center gap-1">
                      <Button variant="outline" size="icon" aria-label="이전 페이지">
                        <ChevronLeft aria-hidden className="size-4" />
                      </Button>
                      <PaginationContent>
                        <PaginationItem>
                          <Button variant="ghost" size="sm">
                            1
                          </Button>
                        </PaginationItem>
                        <PaginationItem>
                          <Button size="sm">2</Button>
                        </PaginationItem>
                        <PaginationItem>
                          <Button variant="ghost" size="sm">
                            3
                          </Button>
                        </PaginationItem>
                      </PaginationContent>
                      <Button variant="outline" size="icon" aria-label="다음 페이지">
                        <ChevronRight aria-hidden className="size-4" />
                      </Button>
                    </div>
                  </Pagination>
                </DemoTile>

                <DemoTile name="Accordion">
                  <Accordion type="single" collapsible defaultValue="item-1">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>결제는 언제 청구되나요</AccordionTrigger>
                      <AccordionContent>매월 1일에 전월 사용량 기준으로 청구합니다.</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                      <AccordionTrigger>플랜을 변경할 수 있나요</AccordionTrigger>
                      <AccordionContent>설정 화면에서 언제든지 변경할 수 있습니다.</AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </DemoTile>

                <DemoTile name="Steps" wide>
                  <Steps>
                    <Step state="complete">
                      <StepIndicator>1</StepIndicator>
                      <StepLabel>계정 생성</StepLabel>
                      <StepDescription>완료</StepDescription>
                    </Step>
                    <Step state="current">
                      <StepIndicator>2</StepIndicator>
                      <StepLabel>본인 인증</StepLabel>
                      <StepDescription>진행중</StepDescription>
                    </Step>
                    <Step state="pending">
                      <StepIndicator>3</StepIndicator>
                      <StepLabel>결제 정보</StepLabel>
                      <StepDescription>대기</StepDescription>
                    </Step>
                    <Step state="error">
                      <StepIndicator>4</StepIndicator>
                      <StepLabel>최종 확인</StepLabel>
                      <StepDescription>오류</StepDescription>
                    </Step>
                  </Steps>
                </DemoTile>
              </div>
            </section>

            {/* Data Display */}
            <section className="flex flex-col gap-5">
              <h2 className="text-lg font-semibold">Data Display</h2>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <DemoTile name="Card">
                  <Card>
                    <CardHeader>
                      <CardTitle>월간 리포트</CardTitle>
                      <CardDescription>8월 요약 통계입니다.</CardDescription>
                      <CardAction>
                        <Button variant="ghost" size="icon" aria-label="더 보기">
                          <MoreHorizontal aria-hidden className="size-4" />
                        </Button>
                      </CardAction>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">신규 가입자 128명, 활성 사용자 1,204명입니다.</p>
                    </CardContent>
                    <CardFooter>
                      <Button variant="outline" size="sm">
                        내려받기
                      </Button>
                    </CardFooter>
                  </Card>
                </DemoTile>

                <DemoTile name="Table" wide>
                  <Table label="최근 가입자 목록">
                    <TableHeader>
                      <TableRow>
                        <TableHead>이름</TableHead>
                        <TableHead>이메일</TableHead>
                        <TableHead>상태</TableHead>
                        <TableHead numeric>가입일</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>김도윤</TableCell>
                        <TableCell>doyoon@example.com</TableCell>
                        <TableCell>
                          <Badge variant="success">활성</Badge>
                        </TableCell>
                        <TableCell numeric>2026.08.01</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>이서연</TableCell>
                        <TableCell>seoyeon@example.com</TableCell>
                        <TableCell>
                          <Badge variant="warning">대기</Badge>
                        </TableCell>
                        <TableCell numeric>2026.08.12</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </DemoTile>

                <DemoTile name="Avatar">
                  <div className="flex items-center gap-3">
                    <Avatar size="sm">
                      <AvatarFallback>JS</AvatarFallback>
                    </Avatar>
                    <Avatar>
                      <AvatarFallback>DY</AvatarFallback>
                    </Avatar>
                    <Avatar size="lg">
                      <AvatarFallback>SY</AvatarFallback>
                    </Avatar>
                  </div>
                </DemoTile>

                <DemoTile name="Badge">
                  <div className="flex flex-wrap gap-2">
                    <Badge>중립</Badge>
                    <Badge variant="info">정보</Badge>
                    <Badge variant="success">성공</Badge>
                    <Badge variant="warning">주의</Badge>
                    <Badge variant="destructive">위험</Badge>
                  </div>
                </DemoTile>

                <DemoTile name="DescriptionList" wide>
                  <div className="flex flex-col gap-6">
                    <DescriptionList layout="horizontal">
                      <DescriptionItem>
                        <DescriptionTerm>이름</DescriptionTerm>
                        <DescriptionDetail>김도윤</DescriptionDetail>
                      </DescriptionItem>
                      <DescriptionItem>
                        <DescriptionTerm>이메일</DescriptionTerm>
                        <DescriptionDetail>doyoon@example.com</DescriptionDetail>
                      </DescriptionItem>
                      <DescriptionItem>
                        <DescriptionTerm>상태</DescriptionTerm>
                        <DescriptionDetail>
                          <Badge variant="success">활성</Badge>
                        </DescriptionDetail>
                      </DescriptionItem>
                    </DescriptionList>
                    <Separator />
                    <DescriptionList columns="two">
                      <DescriptionItem>
                        <DescriptionTerm>부서</DescriptionTerm>
                        <DescriptionDetail>플랫폼팀</DescriptionDetail>
                      </DescriptionItem>
                      <DescriptionItem>
                        <DescriptionTerm>역할</DescriptionTerm>
                        <DescriptionDetail>관리자</DescriptionDetail>
                      </DescriptionItem>
                    </DescriptionList>
                  </div>
                </DemoTile>

                <DemoTile name="Separator">
                  <div className="flex flex-col gap-4">
                    <div>
                      <p className="text-sm">위 섹션</p>
                      <Separator className="my-3" />
                      <p className="text-sm">아래 섹션</p>
                    </div>
                    <div className="flex h-4 items-center gap-3 text-sm text-muted-foreground">
                      <span>초안</span>
                      <Separator orientation="vertical" />
                      <span>검토중</span>
                      <Separator orientation="vertical" />
                      <span>완료</span>
                    </div>
                  </div>
                </DemoTile>

                <DemoTile name="Skeleton">
                  <div className="flex flex-col gap-3">
                    <Skeleton shape="title" />
                    <Skeleton shape="text" />
                    <Skeleton shape="text" className="w-3/4" />
                    <div className="flex items-center gap-3">
                      <Skeleton shape="circle" />
                      <Skeleton shape="block" className="flex-1" />
                    </div>
                  </div>
                </DemoTile>
              </div>
            </section>

            {/* Feedback */}
            <section className="flex flex-col gap-5">
              <h2 className="text-lg font-semibold">Feedback</h2>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <DemoTile name="Alert" wide>
                  <div className="flex flex-col gap-3">
                    <Alert variant="info">
                      <Info aria-hidden />
                      <div>
                        <AlertTitle>안내</AlertTitle>
                        <AlertDescription>이 화면은 검토용 데이터를 보여줍니다.</AlertDescription>
                      </div>
                    </Alert>
                    <Alert variant="success">
                      <CheckCircle2 aria-hidden />
                      <div>
                        <AlertTitle>저장 완료</AlertTitle>
                        <AlertDescription>변경한 내용이 정상적으로 반영되었습니다.</AlertDescription>
                      </div>
                    </Alert>
                    <Alert variant="warning">
                      <AlertTriangle aria-hidden />
                      <div>
                        <AlertTitle>확인 필요</AlertTitle>
                        <AlertDescription>일부 필드가 비어 있어 저장이 지연될 수 있습니다.</AlertDescription>
                      </div>
                    </Alert>
                    <Alert variant="destructive">
                      <XCircle aria-hidden />
                      <div>
                        <AlertTitle>처리 실패</AlertTitle>
                        <AlertDescription>서버 응답이 없어 요청이 취소되었습니다.</AlertDescription>
                      </div>
                    </Alert>
                  </div>
                </DemoTile>

                <DemoTile name="Progress">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                      <p className="text-sm text-muted-foreground">업로드 60퍼센트</p>
                      <Progress value={60} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <p className="text-sm text-muted-foreground">동기화 80퍼센트</p>
                      <Progress value={80} variant="success" size="sm" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <p className="text-sm text-muted-foreground">처리 중, 남은 시간 미상</p>
                      <Progress value={null} variant="warning" />
                    </div>
                  </div>
                </DemoTile>

                <DemoTile name="Toast">
                  {/* 제어 상태로 열고 닫는다 — defaultOpen을 두지 않으므로
                     마운트 시점에는 화면에 아무것도 나타나지 않는다 */}
                  <Button onClick={() => setToastOpen(true)} variant="outline">
                    <Bell aria-hidden className="size-4" />
                    토스트 보이기
                  </Button>
                  <Toast open={toastOpen} onOpenChange={setToastOpen} variant="success">
                    <div className="flex flex-1 flex-col gap-1">
                      <ToastTitle>저장되었습니다</ToastTitle>
                    </div>
                    <ToastAction altText="실행 취소" onClick={() => setToastOpen(false)}>
                      실행 취소
                    </ToastAction>
                    <ToastClose />
                  </Toast>
                </DemoTile>

                <DemoTile name="Tooltip">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" aria-label="도움말">
                        <Info aria-hidden className="size-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>표에 표시되는 값은 최근 24시간 기준입니다.</TooltipContent>
                  </Tooltip>
                </DemoTile>

                <DemoTile name="EmptyState">
                  <EmptyState variant="no-results" size="compact">
                    <EmptyStateIcon>
                      <Inbox aria-hidden />
                    </EmptyStateIcon>
                    <EmptyStateTitle>검색 결과가 없습니다</EmptyStateTitle>
                    <EmptyStateDescription>다른 검색어로 다시 시도합니다.</EmptyStateDescription>
                    <EmptyStateAction>
                      <Button variant="outline" size="sm">
                        검색어 지우기
                      </Button>
                    </EmptyStateAction>
                  </EmptyState>
                </DemoTile>
              </div>
            </section>
          </div>

          <ToastViewport />
        </div>
      </ToastProvider>
    </TooltipProvider>
  )
}
