import { useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { WORK_ITEMS } from "@/data/site-content"
import { cn } from "@/lib/utils"

function DeliverablePreview({
  index,
  isActive,
}: {
  index: number
  isActive: boolean
}) {
  if (index === 0) {
    return (
      <div
        className={cn(
          "grid grid-cols-3 gap-2 rounded-xl border p-3",
          isActive
            ? "border-primary-foreground/25 bg-primary-foreground/10"
            : "border-navy-border bg-navy-surface"
        )}
        aria-hidden="true"
      >
        {["Mon", "Wed", "Fri"].map((day, i) => (
          <div
            key={day}
            className={cn(
              "flex flex-col gap-1.5 rounded-lg border p-2",
              isActive
                ? "border-primary-foreground/20 bg-primary-foreground/10"
                : i === 1
                  ? "border-primary/60 bg-primary/15"
                  : "border-navy-border bg-card/40"
            )}
          >
            <span className="font-mono text-[10px] opacity-80">{day}</span>
            <span
              className={cn(
                "h-6 rounded-xs",
                isActive ? "bg-primary-foreground/20" : "bg-navy-border"
              )}
            />
          </div>
        ))}
      </div>
    )
  }

  if (index === 1) {
    return (
      <div
        className={cn(
          "flex flex-col gap-2 rounded-xl border p-3",
          isActive
            ? "border-primary-foreground/25 bg-primary-foreground/10"
            : "border-navy-border bg-navy-surface"
        )}
        aria-hidden="true"
      >
        <div
          className={cn(
            "flex items-center justify-between rounded-md border px-2.5 py-1.5",
            isActive ? "border-primary-foreground/20" : "border-navy-border"
          )}
        >
          <span className="size-2 rounded-full bg-current opacity-80" />
          <div className="flex gap-1.5">
            <span className="h-1.5 w-6 rounded-xs bg-current opacity-35" />
            <span className="h-1.5 w-6 rounded-xs bg-current opacity-35" />
          </div>
        </div>
        <div className="grid grid-cols-[1.2fr_0.8fr] gap-2">
          <div className="flex flex-col gap-1.5 rounded-md border border-current/15 p-2">
            <span className="h-2 w-4/5 rounded-xs bg-current opacity-70" />
            <span className="h-1.5 w-3/5 rounded-xs bg-current opacity-30" />
          </div>
          <div className="rounded-md border border-current/15 p-2">
            <span className="block h-5 rounded-xs bg-current opacity-20" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        "grid grid-cols-3 gap-2 rounded-xl border p-3",
        isActive
          ? "border-primary-foreground/25 bg-primary-foreground/10"
          : "border-navy-border bg-navy-surface"
      )}
      aria-hidden="true"
    >
      <div className="flex flex-col justify-between gap-2 rounded-lg border border-current/15 p-2">
        <span className="font-heading text-base font-bold leading-none">
          Aa
        </span>
        <span className="font-mono text-[10px] opacity-75">Mulish</span>
      </div>
      <div className="flex flex-col justify-between gap-2 rounded-lg border border-current/15 p-2">
        <div className="flex gap-1">
          <span className="size-3.5 rounded-xs bg-primary ring-1 ring-primary-foreground/30" />
          <span className="size-3.5 rounded-xs bg-navy-surface ring-1 ring-current/25" />
          <span className="size-3.5 rounded-xs bg-card ring-1 ring-current/25" />
        </div>
        <span className="font-mono text-[10px] opacity-75">Palette</span>
      </div>
      <div className="flex flex-col justify-between gap-2 rounded-lg border border-current/15 p-2">
        <span className="font-mono text-xs font-semibold">4px</span>
        <span className="font-mono text-[10px] opacity-75">Scale</span>
      </div>
    </div>
  )
}

export function Work() {
  const [activeIndex, setActiveIndex] = useState(0)

  function handlePrev() {
    setActiveIndex(
      (prev) => (prev - 1 + WORK_ITEMS.length) % WORK_ITEMS.length
    )
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % WORK_ITEMS.length)
  }

  return (
    <section
      id="work"
      className="surface-navy bg-navy-surface py-16 text-navy-foreground lg:py-20"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-xs font-semibold tracking-[0.06em] text-navy-muted uppercase">
            What we can create
          </span>
          <h2 className="font-heading text-3xl font-bold tracking-[-0.025em] uppercase sm:text-4xl">
            <span className="text-navy-muted">Clear, Consistent </span>
            <span className="text-navy-foreground">Digital Craft</span>
          </h2>
          <p className="max-w-xl text-sm text-navy-muted sm:text-base">
            A showcase of the creative and digital deliverables available
            through ProdWave.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {WORK_ITEMS.map((item, index) => {
            const isActive = index === activeIndex
            return (
              <Card
                key={item.title}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "flex cursor-pointer flex-col justify-between gap-6 rounded-2xl p-6 ring-0 transition-[background-color,border-color,color] duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
                  isActive
                    ? "border border-primary bg-primary text-primary-foreground"
                    : "border border-navy-border bg-navy-surface text-navy-foreground hover:border-primary/60"
                )}
              >
                <CardHeader className="gap-2 p-0">
                  <span
                    className={cn(
                      "font-mono text-xs font-semibold tracking-[0.04em] uppercase",
                      isActive ? "text-primary-foreground/85" : "text-navy-muted"
                    )}
                  >
                    {item.category}
                  </span>
                  <CardTitle className="font-heading text-xl font-semibold text-current">
                    {item.title}
                  </CardTitle>
                  <CardDescription
                    className={cn(
                      "text-sm leading-relaxed",
                      isActive ? "text-primary-foreground/90" : "text-navy-muted"
                    )}
                  >
                    {item.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex flex-col gap-4 p-0">
                  <DeliverablePreview index={index} isActive={isActive} />
                  <div className="flex flex-wrap gap-2">
                    {item.deliverables.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className={cn(
                          isActive &&
                            "bg-primary-foreground/15 text-primary-foreground"
                        )}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              shape="pill"
              onClick={handlePrev}
              aria-label="Previous deliverable highlight"
              className="border-navy-border bg-transparent text-navy-foreground hover:border-primary hover:bg-navy-surface"
            >
              <ArrowLeft />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              shape="pill"
              onClick={handleNext}
              aria-label="Next deliverable highlight"
              className="border-navy-border bg-transparent text-navy-foreground hover:border-primary hover:bg-navy-surface"
            >
              <ArrowRight />
            </Button>
          </div>
          <span className="font-mono text-xs tabular-nums text-navy-muted">
            0{activeIndex + 1} / 0{WORK_ITEMS.length}
          </span>
        </div>
      </div>
    </section>
  )
}
