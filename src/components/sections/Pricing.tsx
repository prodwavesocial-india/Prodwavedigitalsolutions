import { ArrowUpRight, Check } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { PRICING_TIERS } from "@/data/site-content"
import { cn } from "@/lib/utils"

const TIER_SURFACE_STYLES: Record<string, string> = {
  classic:
    "border-border bg-card text-foreground hover:border-primary/40",
  premium:
    "surface-navy border-2 border-primary bg-background text-foreground",
  elite:
    "border-border bg-hero-surface/65 text-foreground hover:border-primary/40",
}

const TIER_TAG_FALLBACK: Record<string, string> = {
  classic: "Starter",
  premium: "Most popular",
  elite: "Enterprise",
}

export function Pricing() {
  return (
    <section id="pricing" className="bg-background py-16 lg:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="font-mono text-xs font-semibold tracking-[0.06em] text-primary uppercase">
            Transparent pricing
          </span>
          <h2 className="font-heading max-w-2xl text-3xl font-bold tracking-[-0.025em] text-foreground text-balance sm:text-4xl">
            Flexible Plans Tailored to Your Stage of Growth
          </h2>
          <p className="max-w-2xl text-base text-muted-foreground text-pretty">
            Choose a structured package or reach out for a custom scope across
            marketing, web, IT, and HR operations.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, index) => {
            const stepCode = String(index + 1).padStart(2, "0")
            const tagLabel = tier.badge ?? TIER_TAG_FALLBACK[tier.id]

            return (
              <Card
                key={tier.id}
                className={cn(
                  "group flex flex-col justify-between rounded-3xl border p-6 ring-0 transition-[border-color,background-color] duration-200 ease-[cubic-bezier(0.2,0,0,1)] sm:p-8",
                  TIER_SURFACE_STYLES[tier.id] ?? "border-border bg-card"
                )}
              >
                <div className="flex flex-col gap-6">
                  <CardHeader className="flex flex-col gap-4 p-0">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "font-mono text-xs font-semibold tabular-nums",
                          tier.featured ? "text-primary" : "text-muted-foreground"
                        )}
                      >
                        {stepCode}
                      </span>
                      {tagLabel && (
                        <Badge
                          variant={tier.featured ? "default" : "outline"}
                          className="font-mono text-[11px] font-semibold tracking-[0.04em] uppercase"
                        >
                          {tagLabel}
                        </Badge>
                      )}
                    </div>

                    <CardTitle
                      className={cn(
                        "font-heading text-base font-semibold",
                        tier.featured ? "text-foreground" : "text-primary"
                      )}
                    >
                      {tier.tier}
                    </CardTitle>

                    <div className="flex min-h-16 flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="font-heading text-4xl leading-none font-bold tracking-[-0.03em] tabular-nums text-foreground">
                        {tier.price}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {tier.period}
                      </span>
                    </div>

                    <CardDescription className="min-h-11 text-sm leading-relaxed text-muted-foreground">
                      {tier.description}
                    </CardDescription>
                  </CardHeader>

                  <Separator />

                  <CardContent className="p-0">
                    <ul className="flex flex-col gap-3.5 text-sm text-foreground">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <span
                            className={cn(
                              "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                              tier.featured
                                ? "bg-primary text-primary-foreground"
                                : "bg-accent text-primary"
                            )}
                            aria-hidden="true"
                          >
                            <Check className="size-3" strokeWidth={2.25} />
                          </span>
                          <span className="leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>

                <CardFooter className="border-t-0 bg-transparent px-0 pt-8 pb-6 sm:pb-8">
                  {tier.featured ? (
                    <Button
                      size="lg"
                      shape="pill"
                      className="h-12 w-full justify-between pr-2 pl-6 text-xs font-semibold tracking-[0.04em] uppercase"
                      render={<a href="#contact" />}
                      nativeButton={false}
                    >
                      <span>{tier.ctaLabel}</span>
                      <span
                        className="grid size-8 place-items-center rounded-full bg-primary-foreground text-primary transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="size-4" strokeWidth={2} />
                      </span>
                    </Button>
                  ) : (
                    <Button
                      size="lg"
                      variant="outline"
                      shape="pill"
                      className="h-12 w-full justify-between pr-5 pl-6 text-xs font-semibold tracking-[0.04em] uppercase"
                      render={<a href="#contact" />}
                      nativeButton={false}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowUpRight
                        data-icon="inline-end"
                        className="transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Button>
                  )}
                </CardFooter>
              </Card>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-secondary/60 px-6 py-4 text-xs text-muted-foreground">
          <span>
            Direct collaboration with our 6-member in-house team in Mira Road.
          </span>
          <span className="font-mono">
            *Quarterly starting rate varies by project scope
          </span>
        </div>
      </div>
    </section>
  )
}
