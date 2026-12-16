import { useState } from "react"
import { ArrowUpRight, Mail } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BRAND,
  HERO_CONSOLE_TABS,
  HERO_LEDGER_TRACKS,
} from "@/data/site-content"
import { cn } from "@/lib/utils"

export function Hero() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  function handleQuickStart(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) return
    setSubmitted(true)
    const subject = "Project enquiry from ProdWave website"
    const body = `Hi ProdWave team,\n\nPlease reach out to us at: ${trimmed}\n`
    const params = new URLSearchParams({ subject, body })
    window.location.href = `mailto:${BRAND.email}?${params.toString()}`
  }

  return (
    <section id="home" className="px-4 pt-6 pb-12 sm:px-6">
      <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-3xl bg-hero-surface px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:gap-10">
        <div className="animate-enter flex flex-col items-start gap-6 lg:col-span-7">
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.06em] text-primary uppercase">
            <span className="h-px w-6 bg-primary" aria-hidden="true" />
            <span>Beyond the expected</span>
          </div>

          <h1 className="font-heading max-w-xl text-4xl font-bold tracking-[-0.025em] text-foreground text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            <span className="text-primary">From Brainwaves</span>
            <br />
            to ProdWave
          </h1>

          <p className="max-w-md text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            Creative marketing, in-house HR compliances, and practical IT
            solutions to help your business look professional, stay compliant,
            and stand out online.
          </p>

          <form
            onSubmit={handleQuickStart}
            className="flex w-full max-w-lg flex-wrap items-center gap-3 pt-1"
          >
            <label className="flex h-11 flex-1 min-w-60 items-center gap-2.5 rounded-full border border-border bg-card px-4 focus-within:border-primary">
              <span className="sr-only">Work email</span>
              <Mail
                className="size-4 shrink-0 text-muted-foreground"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email to start a project"
                inputMode="email"
                className="h-auto border-0 bg-transparent p-0 text-sm shadow-none focus-visible:ring-0"
              />
            </label>

            <Button
              type="submit"
              size="lg"
              shape="pill"
              className="h-11 gap-3 pr-2 pl-5 text-xs font-semibold tracking-[0.04em] uppercase"
            >
              <span>Get Started</span>
              <span
                className="grid size-7 place-items-center rounded-full bg-card text-primary"
                aria-hidden="true"
              >
                <ArrowUpRight className="size-4" strokeWidth={2} />
              </span>
            </Button>
          </form>

          {submitted ? (
            <p className="text-xs font-medium text-primary">
              Email draft opened for {email}. You can also write directly to{" "}
              <a href={`mailto:${BRAND.email}`} className="underline">
                {BRAND.email}
              </a>
              .
            </p>
          ) : (
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span>Marketing that connects. Operations that deliver on time</span>
              <a
                href="#services"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                Explore services
              </a>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <Card
            className="animate-enter gap-0 rounded-2xl border border-border bg-card py-0 ring-0"
            style={{ animationDelay: "80ms" }}
            aria-label="ProdWave client delivery and operations console"
          >
            <CardHeader className="border-b border-border px-5 py-4">
              <CardTitle className="text-base font-semibold">
                Client Delivery &amp; Ops Console
              </CardTitle>
              <CardDescription>
                Mira Road studio · 6-member in-house team
              </CardDescription>
              <CardAction>
                <Badge variant="secondary" className="gap-1.5 font-mono">
                  <span
                    className="size-1.5 rounded-full bg-positive"
                    aria-hidden="true"
                  />
                  On track
                </Badge>
              </CardAction>
            </CardHeader>

            <Tabs defaultValue="all" className="gap-0">
              <div className="border-b border-border bg-secondary/70 px-5 py-2.5">
                <TabsList className="w-full">
                  {HERO_CONSOLE_TABS.map((tab) => (
                    <TabsTrigger key={tab.id} value={tab.id}>
                      {tab.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {HERO_CONSOLE_TABS.map((tab) => {
                const visibleTracks =
                  tab.id === "all"
                    ? HERO_LEDGER_TRACKS
                    : HERO_LEDGER_TRACKS.filter((t) => t.category === tab.id)

                return (
                  <TabsContent key={tab.id} value={tab.id}>
                    <CardContent className="flex flex-col gap-0 p-0">
                      <div className="flex flex-col gap-3 border-b border-border px-5 py-4">
                        <div className="flex items-end justify-between gap-4">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-xs text-muted-foreground">
                              {tab.metricLabel}
                            </span>
                            <span className="font-heading text-2xl font-bold tracking-[-0.02em] tabular-nums text-foreground">
                              {tab.metricValue}
                            </span>
                          </div>
                          <span className="text-right text-xs text-muted-foreground">
                            {tab.metricNote}
                          </span>
                        </div>

                        <div
                          className="grid h-14 grid-cols-6 items-end gap-2 rounded-lg border border-border bg-secondary/60 px-3 pt-2.5 pb-2"
                          aria-hidden="true"
                        >
                          {tab.bars.map((bar) => (
                            <div
                              key={bar.label}
                              className="flex h-full flex-col items-center justify-end gap-1"
                            >
                              <div className="flex w-full flex-1 items-end">
                                <div
                                  className={cn(
                                    "w-full rounded-xs transition-[height,background-color] duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
                                    bar.active
                                      ? "bg-primary"
                                      : "bg-muted-foreground/25"
                                  )}
                                  style={{ height: `${bar.pct}%` }}
                                />
                              </div>
                              <span className="font-mono text-[10px] leading-none tabular-nums text-muted-foreground">
                                {bar.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col">
                        {visibleTracks.map((track, index) => (
                          <div key={track.id}>
                            {index > 0 && <Separator />}
                            <div className="grid grid-cols-[auto_1fr_auto] items-start gap-3 px-5 py-3">
                              <span className="pt-0.5 font-mono text-xs font-semibold tabular-nums text-primary">
                                {track.id}
                              </span>
                              <div className="flex flex-col gap-0.5">
                                <span className="text-sm font-medium text-foreground">
                                  {track.discipline}
                                </span>
                                <span className="text-xs leading-snug text-muted-foreground">
                                  {track.scope}
                                </span>
                              </div>
                              <div className="flex flex-col items-end gap-0.5 text-right">
                                <span className="font-mono text-xs font-semibold tabular-nums text-foreground">
                                  {track.cadence}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {track.status}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </TabsContent>
                )
              })}
            </Tabs>

            <CardFooter className="grid grid-cols-3 gap-4 border-t border-border bg-secondary/60 px-5 py-3.5">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                  2024
                </span>
                <span className="text-xs text-muted-foreground">
                  Established
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                  100%
                </span>
                <span className="text-xs text-muted-foreground">
                  In-house HR
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                  24/7
                </span>
                <span className="text-xs text-muted-foreground">
                  IT support
                </span>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  )
}
