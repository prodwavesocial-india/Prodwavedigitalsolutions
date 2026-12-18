import { ShieldCheck } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { HR_BADGES, HR_CARDS } from "@/data/site-content"

export function HrCompliances() {
  return (
    <section
      id="hr-services"
      className="surface-navy bg-navy-surface py-16 text-navy-foreground lg:py-20"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6">
        <div className="flex max-w-3xl flex-col gap-3">
          <span className="text-xs font-semibold tracking-[0.06em] text-navy-muted uppercase">
            HR Services &amp; Compliances
          </span>
          <h2 className="font-heading text-3xl font-bold tracking-[-0.02em] text-navy-foreground text-balance sm:text-4xl">
            Self-Hosted. 100% In-House. Delivered Right On Time
          </h2>
          <p className="text-base leading-relaxed text-navy-muted text-pretty">
            We maintain a completely self-hosted, in-house HR infrastructure—meaning
            your workforce data stays private, every project is tracked manually
            by dedicated specialists, and every compliance deadline is met
            without fail.
          </p>
        </div>

        <Alert className="flex flex-col gap-4 rounded-2xl border border-navy-border bg-card p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 size-5 shrink-0 text-primary"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <AlertTitle className="font-heading text-base font-semibold text-foreground">
                Zero Third-Party Outsourcing. Total Accountability
              </AlertTitle>
              <AlertDescription className="text-sm text-muted-foreground">
                Because our HR systems are self-hosted and run entirely in-house,
                nothing slips through automated cracks.
              </AlertDescription>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 lg:shrink-0">
            {HR_BADGES.map((label) => (
              <Badge key={label} variant="secondary">
                {label}
              </Badge>
            ))}
          </div>
        </Alert>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {HR_CARDS.map((card) => {
            const Icon = card.icon
            return (
              <Card
                key={card.code}
                className="rounded-2xl border border-navy-border bg-card p-6 ring-0"
              >
                <CardHeader className="gap-4 p-0">
                  <div className="flex items-center justify-between gap-4">
                    <div className="grid size-10 place-items-center rounded-xl border border-navy-border bg-secondary text-navy-foreground">
                      <Icon className="size-4" strokeWidth={1.5} />
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-navy-muted">
                      {card.code}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <CardTitle className="font-heading text-lg font-semibold text-foreground">
                      {card.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                      {card.description}
                    </CardDescription>
                  </div>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
