import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

export const metadata: Metadata = {
  title: "사용법 | 오늘의 할 일",
}

const STEPS: { title: string; description: string }[] = [
  {
    title: "할 일 추가",
    description:
      "입력창에 할 일을 적고 Enter를 누르세요. 새 항목은 목록 맨 아래에 추가되고, 전체 보기로 돌아갑니다.",
  },
  {
    title: "완료 표시",
    description:
      "항목 왼쪽의 체크박스를 누르면 완료 처리되어 취소선이 그어집니다. 다시 누르면 진행중으로 돌아갑니다.",
  },
  {
    title: "내용 수정",
    description:
      "항목의 글자를 더블클릭하면 수정할 수 있습니다. Enter로 저장하고, Esc로 취소합니다. 빈 값으로 저장하면 원래 내용이 유지됩니다.",
  },
  {
    title: "삭제",
    description: "항목 오른쪽의 휴지통 버튼을 누르면 그 할 일이 삭제됩니다.",
  },
  {
    title: "필터로 모아 보기",
    description:
      "전체 · 진행중 · 완료 탭으로 원하는 상태의 할 일만 골라 볼 수 있습니다.",
  },
  {
    title: "완료한 일 한 번에 지우기",
    description:
      "완료된 항목이 있으면 목록 아래에 '완료한 일 지우기' 버튼이 나타납니다. 괄호 안 숫자는 지워질 항목 수입니다.",
  },
]

export default function GuidePage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <Link
        href="/"
        className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />할 일로 돌아가기
      </Link>
      <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
      <ol className="flex flex-col gap-5">
        {STEPS.map(({ title, description }, index) => (
          <li key={title} className="flex gap-3">
            <span
              aria-hidden
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium"
            >
              {index + 1}
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-sm font-semibold">{title}</h2>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-xs text-muted-foreground">
        할 일은 사용 중인 브라우저에만 저장되며, 다른 브라우저나 기기와는
        공유되지 않습니다.
      </p>
    </main>
  )
}
