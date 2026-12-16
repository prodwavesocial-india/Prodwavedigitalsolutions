import { ArrowDownRight } from "lucide-react"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ABOUT_PILLARS } from "@/data/site-content"

export function About() {
  return (
    <section id="about" className="bg-navy-surface pt-2">
      <div className="rounded-b-3xl bg-background pt-12 pb-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold tracking-[0.06em] text-primary uppercase">
                  About ProdWave
                </span>
                <h2 className="font-heading text-3xl font-bold tracking-[-0.02em] text-foreground uppercase sm:text-4xl">
                  Our
                  <br />
                  Approach
                </h2>
              </div>
              <ArrowDownRight
                className="mt-6 size-7 text-muted-foreground"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {ABOUT_PILLARS.map((pillar) => (
                <Card
                  key={pillar.code}
                  className="rounded-2xl border border-border bg-secondary/70 p-4 ring-0"
                >
                  <CardHeader className="gap-1.5 p-0">
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle className="font-heading text-base font-semibold text-foreground">
                        {pillar.title}
                      </CardTitle>
                      <span className="font-mono text-xs font-semibold tabular-nums text-primary">
                        {pillar.code}
                      </span>
                    </div>
                    <CardDescription className="text-xs leading-snug text-muted-foreground">
                      {pillar.summary}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7">
            <h3 className="font-heading text-2xl font-semibold leading-snug tracking-[-0.02em] text-foreground sm:text-3xl">
              We say &ldquo;no&rdquo; to volume so we can say &ldquo;yes&rdquo;
              to obsessive quality for every brand we partner with.
            </h3>
            <p className="text-base leading-relaxed text-muted-foreground">
              Since 2024, our 6-member team in Mira Road has been helping
              ambitious brands get seen and remembered online. At ProdWave
              Marketing &amp; IT Solutions, we deliver everything from standout
              creative and custom websites to full-scale digital marketing,
              in-house HR compliances, and 24/7 IT support in one place.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Unlike big agencies that stretch themselves thin, we strictly
              limit the number of clients we take on. That means faster
              turnarounds, direct collaboration, and bespoke solutions
              engineered around your exact business goals. Our focus is simple:
              understand what your business needs and showcase it with clear
              ideas and thoughtful execution.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
