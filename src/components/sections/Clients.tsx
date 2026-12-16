import { ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CLIENTS } from "@/data/site-content"

function TorqueMarketingStudy() {
  return (
    <div
      className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-6"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs tabular-nums text-muted-foreground">
          01 / Digital Presence
        </span>
        <span className="size-2 rounded-full bg-primary" />
      </div>

      <div className="grid grid-cols-[1fr_auto] items-center gap-6 py-2">
        <div className="flex flex-col gap-3">
          <div className="h-px w-full bg-border" />
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-heading text-2xl font-bold tracking-[-0.03em] text-foreground">
              Torque
            </span>
            <span className="font-mono text-xs text-primary">Social &amp; Brand</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <span className="h-2 rounded-xs bg-foreground/85" />
            <span className="h-2 rounded-xs bg-primary" />
            <span className="h-2 rounded-xs bg-border" />
          </div>
          <div className="h-px w-full bg-border" />
        </div>

        <svg
          viewBox="0 0 88 88"
          className="size-20 shrink-0 text-foreground"
          fill="none"
        >
          <circle
            cx="44"
            cy="44"
            r="38"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1.25"
          />
          <circle
            cx="44"
            cy="44"
            r="24"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.25"
          />
          <path
            d="M44 6A38 38 0 0 1 82 44"
            className="stroke-primary"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="44" cy="44" r="5" className="fill-primary" />
        </svg>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[11px] text-muted-foreground">
        <span>Creative campaigns</span>
        <span>Brand visibility</span>
      </div>
    </div>
  )
}

function PropconnectSoftwareStudy() {
  return (
    <div
      className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-secondary/70 p-6"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
        <span>02 / Software Architecture</span>
        <span className="text-primary">Web App</span>
      </div>

      <div className="grid grid-cols-4 gap-2.5">
        <div className="col-span-2 flex h-20 flex-col justify-between rounded-xl border border-border bg-background/80 p-3">
          <div className="h-1.5 w-14 rounded-xs bg-foreground/70" />
          <div className="flex flex-col gap-1.5">
            <div className="h-1.5 w-full rounded-xs bg-muted-foreground/30" />
            <div className="h-1.5 w-3/4 rounded-xs bg-muted-foreground/30" />
          </div>
        </div>
        <div className="flex h-20 flex-col justify-between rounded-xl border border-primary bg-primary/20 p-3">
          <div className="size-2.5 rounded-full bg-primary" />
          <div className="h-1.5 w-full rounded-xs bg-foreground/80" />
        </div>
        <div className="flex h-20 flex-col justify-between rounded-xl border border-border bg-background/50 p-3">
          <div className="h-1.5 w-8 rounded-xs bg-muted-foreground/35" />
          <div className="h-6 rounded-xs bg-border/60" />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[11px] text-muted-foreground">
        <span>Property discovery</span>
        <span>Intuitive flow</span>
      </div>
    </div>
  )
}

function PharmaconnectSystemStudy() {
  return (
    <div
      className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-card p-6"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
        <span>03 / Accessible Interface</span>
        <span className="text-primary">Web Build</span>
      </div>

      <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-secondary/50 p-4">
        <div className="flex items-center gap-3.5">
          <div className="grid size-11 place-items-center rounded-xl border border-primary/25 bg-card">
            <svg viewBox="0 0 24 24" className="size-5 text-primary" fill="none">
              <path
                d="M12 4v16M4 12h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="h-2 w-28 rounded-xs bg-foreground/80" />
            <span className="h-1.5 w-20 rounded-xs bg-muted-foreground/40" />
          </div>
        </div>
        <div className="flex gap-1.5">
          <span className="h-6 w-2 rounded-xs bg-border" />
          <span className="h-6 w-2 rounded-xs bg-primary/45" />
          <span className="h-6 w-2 rounded-xs bg-primary" />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[11px] text-muted-foreground">
        <span>Clean connections</span>
        <span>Seamless UX</span>
      </div>
    </div>
  )
}

export function Clients() {
  const [torque, propconnect, pharmaconnect] = CLIENTS

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20"
    >
      <div className="flex flex-col gap-10">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-7">
            <span className="font-mono text-xs font-semibold tracking-[0.06em] tabular-nums text-primary uppercase">
              SELECTED COLLABORATIONS / 001—003
            </span>
            <h2
              id="clients-heading"
              className="font-heading text-3xl font-bold tracking-[-0.025em] text-foreground text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
            >
              Good Ideas. Great Brands. Meaningful Digital Experiences.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-base leading-relaxed text-muted-foreground text-pretty">
              We collaborate with ambitious brands to create thoughtful digital
              experiences that connect ideas with people.
            </p>
          </div>
        </div>

        <Separator />

        {/* Alternating Editorial Showcase */}
        <div className="flex flex-col gap-8">
          {/* 01. Torque Cafe — Digital Marketing (Left Copy / Right Study on Hero Surface) */}
          <article className="group grid grid-cols-1 items-center gap-8 rounded-3xl border border-border bg-hero-surface p-6 transition-[border-color] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:border-primary/50 sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-foreground/10 pb-4">
                <Badge className="px-3 py-1 font-mono text-xs font-semibold tracking-[0.06em]">
                  {torque.category}
                </Badge>
                <span className="font-mono text-5xl leading-none font-bold tracking-[-0.04em] tabular-nums text-primary sm:text-6xl">
                  {torque.id}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {torque.logoSrc ? (
                  <img
                    src={torque.logoSrc}
                    alt={torque.logoAlt ?? torque.name}
                    className="max-h-12 w-auto object-contain"
                  />
                ) : (
                  <h3 className="font-heading text-3xl font-bold tracking-[-0.03em] text-foreground transition-colors duration-200 group-hover:text-primary sm:text-4xl lg:text-[2.75rem]">
                    {torque.name}
                  </h3>
                )}
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground text-pretty">
                  {torque.overview}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="flex flex-wrap gap-2">
                  {torque.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.04em] text-foreground uppercase transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Discuss marketing</span>
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <TorqueMarketingStudy />
            </div>
          </article>

          {/* 02. Propconnect — Software Development (Alternating: Left Study / Right Copy on Deep Navy) */}
          <article className="surface-navy group grid grid-cols-1 items-center gap-8 rounded-3xl border border-border bg-background p-6 text-foreground transition-[border-color] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:border-primary sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <PropconnectSoftwareStudy />
            </div>

            <div className="order-1 flex flex-col gap-6 lg:order-2 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
                <span className="font-mono text-5xl leading-none font-bold tracking-[-0.04em] tabular-nums text-primary sm:text-6xl">
                  {propconnect.id}
                </span>
                <Badge className="px-3 py-1 font-mono text-xs font-semibold tracking-[0.06em]">
                  {propconnect.category}
                </Badge>
              </div>

              <div className="flex flex-col gap-3">
                {propconnect.logoSrc ? (
                  <img
                    src={propconnect.logoSrc}
                    alt={propconnect.logoAlt ?? propconnect.name}
                    className="max-h-12 w-auto object-contain"
                  />
                ) : (
                  <h3 className="font-heading text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem]">
                    {propconnect.name}
                  </h3>
                )}
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground text-pretty">
                  {propconnect.overview}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="flex flex-wrap gap-2">
                  {propconnect.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.04em] text-foreground uppercase transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Build software</span>
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </article>

          {/* 03. Pharmaconnect — Software Development (Left Copy / Right Study on Off-White Studio Surface) */}
          <article className="group grid grid-cols-1 items-center gap-8 rounded-3xl border border-border bg-secondary/50 p-6 transition-[border-color,background-color] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:border-primary/50 hover:bg-secondary/70 sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="h-1 w-14 rounded-full bg-primary" aria-hidden="true" />
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
                <Badge className="px-3 py-1 font-mono text-xs font-semibold tracking-[0.06em]">
                  {pharmaconnect.category}
                </Badge>
                <span className="font-mono text-5xl leading-none font-bold tracking-[-0.04em] tabular-nums text-foreground/25 transition-colors duration-200 group-hover:text-primary sm:text-6xl">
                  {pharmaconnect.id}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {pharmaconnect.logoSrc ? (
                  <img
                    src={pharmaconnect.logoSrc}
                    alt={pharmaconnect.logoAlt ?? pharmaconnect.name}
                    className="max-h-12 w-auto object-contain"
                  />
                ) : (
                  <h3 className="font-heading text-3xl font-bold tracking-[-0.03em] text-foreground transition-colors duration-200 group-hover:text-primary sm:text-4xl lg:text-[2.75rem]">
                    {pharmaconnect.name}
                  </h3>
                )}
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground text-pretty">
                  {pharmaconnect.overview}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="flex flex-wrap gap-2">
                  {pharmaconnect.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.04em] text-primary uppercase transition-colors duration-150 hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Start a project</span>
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PharmaconnectSystemStudy />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
