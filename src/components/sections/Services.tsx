import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SERVICES } from "@/data/site-content"

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="text-xs font-semibold tracking-[0.06em] text-primary uppercase">
            What we do
          </span>
          <h2 className="font-heading text-3xl font-bold tracking-[-0.025em] text-balance uppercase sm:text-4xl">
            <span className="text-muted-foreground">What We Can Do </span>
            <span className="text-primary">For You</span>
          </h2>
        </div>

        <div className="overflow-hidden rounded-3xl bg-navy-surface text-navy-foreground">
          <div className="divide-y divide-navy-border">
            {SERVICES.map((service) => {
              const Icon = service.icon
              return (
                <div
                  key={service.code}
                  className="grid grid-cols-1 items-start gap-4 px-6 py-7 sm:px-10 sm:py-8 md:grid-cols-12 md:gap-6"
                >
                  <div className="flex items-center gap-3 md:col-span-2 md:pt-1">
                    <ArrowDownRight
                      className="size-4 text-navy-muted"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-semibold tabular-nums text-navy-muted">
                      {service.code}
                    </span>
                    <Icon
                      className="size-4 text-navy-muted"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-heading text-xl font-semibold text-navy-foreground text-balance sm:text-2xl">
                      {service.title}
                    </h3>
                  </div>
                  <div className="md:col-span-6">
                    <p className="text-sm leading-relaxed text-navy-muted text-pretty sm:text-base">
                      {service.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 bg-primary px-6 py-5 text-primary-foreground sm:px-10">
            <div className="flex flex-col gap-0.5">
              <span className="font-heading text-xl font-semibold sm:text-2xl">
                Ready to discuss your scope?
              </span>
              <span className="text-xs text-primary-foreground/85">
                One partner across marketing, web, IT support, and HR compliance
              </span>
            </div>

            <Button
              variant="outline"
              shape="pill"
              size="lg"
              className="border-primary-foreground bg-transparent text-xs font-semibold tracking-[0.04em] text-primary-foreground uppercase hover:bg-primary-hover hover:text-primary-foreground"
              render={<a href="#contact" />}
              nativeButton={false}
            >
              Schedule a Consultation
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
