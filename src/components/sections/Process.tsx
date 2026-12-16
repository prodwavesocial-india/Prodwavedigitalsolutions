import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { PROCESS_STEPS } from "@/data/site-content"

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-col items-center gap-10">
        <div className="flex max-w-2xl flex-col items-center gap-3 text-center">
          <span className="text-xs font-semibold tracking-[0.06em] text-primary uppercase">
            Why ProdWave
          </span>
          <h2 className="font-heading text-3xl font-semibold tracking-[-0.02em] text-foreground text-balance sm:text-4xl">
            Everything Your Brand Needs to Show Up Well
          </h2>
          <p className="text-base text-muted-foreground text-pretty">
            A straightforward approach to marketing, design, websites, HR
            compliances, and IT solutions.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((step) => (
            <Card
              key={step.num}
              className="h-full rounded-2xl border border-border bg-card p-6 ring-0"
            >
              <CardHeader className="gap-3 p-0">
                <span className="font-mono text-xs font-semibold tabular-nums text-primary">
                  {step.num}
                </span>
                <div className="flex flex-col gap-2">
                  <CardTitle className="font-heading text-lg font-semibold text-foreground">
                    {step.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground text-pretty">
                    {step.description}
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
