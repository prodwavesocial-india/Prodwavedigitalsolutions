import { useMemo, useState } from "react"
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { BRAND, CONTACT_SCOPES } from "@/data/site-content"

export function ContactFooter() {
  const [copied, setCopied] = useState(false)
  const [email, setEmail] = useState("")
  const [selectedScopes, setSelectedScopes] = useState<string[]>([])
  const [submitted, setSubmitted] = useState(false)
  const year = new Date().getFullYear()

  const mailtoHref = useMemo(() => {
    const subject =
      selectedScopes.length > 0
        ? `Project enquiry: ${selectedScopes.join(", ")}`
        : "Project enquiry"
    const lines = ["Hi ProdWave team,"]
    if (selectedScopes.length > 0) {
      lines.push(`\nWe are interested in: ${selectedScopes.join(", ")}.`)
    }
    if (email.trim()) {
      lines.push(`\nReply-to contact: ${email.trim()}`)
    }
    lines.push("\nPlease share next steps.")
    const params = new URLSearchParams({
      subject,
      body: lines.join("\n"),
    })
    return `mailto:${BRAND.email}?${params.toString()}`
  }, [selectedScopes, email])

  function handleFooterSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
    window.location.href = mailtoHref
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(BRAND.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <footer id="contact" className="bg-navy-surface pt-4 text-navy-foreground">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 rounded-t-3xl bg-slate-surface px-6 py-10 text-slate-foreground sm:px-12 sm:py-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <ArrowDownRight
                  className="size-7 shrink-0 text-slate-foreground"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h2 className="font-heading text-3xl font-bold tracking-[-0.02em] text-slate-foreground uppercase sm:text-4xl">
                  Contact
                  <br />
                  Us Today
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-slate-foreground/90 sm:text-base">
                Tell us what you&apos;re working on. We&apos;ll help you explore
                a practical way forward.
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-semibold tracking-[0.04em] text-slate-foreground/85 uppercase">
                Select scope (optional)
              </span>
              <ToggleGroup
                multiple
                variant="outline"
                size="sm"
                spacing={2}
                value={selectedScopes}
                onValueChange={setSelectedScopes}
                className="flex-wrap"
                aria-label="Project scope options"
              >
                {CONTACT_SCOPES.map((scope) => (
                  <ToggleGroupItem
                    key={scope}
                    value={scope}
                    className="border-slate-foreground/30 bg-slate-foreground/10 text-slate-foreground hover:bg-slate-foreground/20 hover:text-slate-foreground aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                  >
                    {scope}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <div className="flex flex-col gap-1 pt-2">
              <span className="text-xs text-slate-foreground/75">
                Our sister businesses
              </span>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-slate-foreground">
                {BRAND.sisterBusinesses.map((business) => (
                  <span key={business}>{business}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-7 lg:col-span-6">
            <div className="flex flex-col gap-3">
              <span className="text-sm font-semibold text-slate-foreground">
                Get a consultation
              </span>
              <form
                onSubmit={handleFooterSubmit}
                className="flex flex-wrap items-center gap-3"
              >
                <label className="flex h-11 min-w-60 flex-1 items-center gap-2.5 rounded-full border border-border bg-card px-4 text-foreground focus-within:border-primary">
                  <span className="sr-only">Email</span>
                  <Mail
                    className="size-4 shrink-0 text-muted-foreground"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email to get started"
                    inputMode="email"
                    className="h-auto border-0 bg-transparent p-0 text-sm text-foreground shadow-none focus-visible:ring-0"
                  />
                </label>

                <Button
                  type="submit"
                  size="lg"
                  shape="pill"
                  className="h-11 gap-3 pr-2 pl-5 text-xs font-semibold tracking-[0.04em] uppercase"
                >
                  <span>Get in touch</span>
                  <span
                    className="grid size-7 place-items-center rounded-full bg-card text-primary"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="size-4" strokeWidth={2} />
                  </span>
                </Button>
              </form>
              {submitted && (
                <p className="text-xs text-slate-foreground/90">
                  Enquiry draft opened for {BRAND.email}.
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-card text-foreground"
                    aria-hidden="true"
                  >
                    <Mail className="size-3.5" strokeWidth={1.75} />
                  </span>
                  <span className="truncate text-sm font-medium text-slate-foreground">
                    {BRAND.email}
                  </span>
                </a>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  shape="pill"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check data-icon="inline-start" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy data-icon="inline-start" />
                      Copy
                    </>
                  )}
                </Button>
              </div>

              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-card text-foreground"
                  aria-hidden="true"
                >
                  <MessageCircle className="size-3.5" strokeWidth={1.75} />
                </span>
                <span className="text-sm text-slate-foreground">
                  WhatsApp — Coming soon
                </span>
              </a>

              <div className="flex items-center gap-3">
                <span
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-card text-foreground"
                  aria-hidden="true"
                >
                  <MapPin className="size-3.5" strokeWidth={1.75} />
                </span>
                <span className="text-sm text-slate-foreground">Mira Road</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-navy-border" />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-navy-muted sm:px-6">
        <span>
          © {year} ProdWave Marketing &amp; IT Solutions. All rights reserved.
        </span>
        <span>Powered by LensBlaze Digital Creatives</span>
      </div>
    </footer>
  )
}
