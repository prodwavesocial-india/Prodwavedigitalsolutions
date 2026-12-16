import { useState } from "react"
import { ArrowUpRight, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { BRAND, NAV_LINKS } from "@/data/site-content"

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b border-border/70 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <a
          href="#home"
          aria-label="ProdWave home"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <img
            src={BRAND.logoUrl}
            alt="ProdWave Logo"
            width={36}
            height={36}
            className="size-9 rounded-lg border border-border bg-card object-contain"
          />
          <span className="flex flex-col">
            <span className="font-heading text-base leading-none font-bold tracking-[-0.015em] text-foreground">
              {BRAND.name}
            </span>
            <span className="mt-1 text-xs leading-none text-muted-foreground">
              {BRAND.tagline}
            </span>
          </span>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold tracking-[0.03em] text-muted-foreground uppercase transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:text-primary focus-visible:text-primary focus-visible:outline-none"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            shape="pill"
            className="hidden border-primary text-primary hover:bg-accent lg:inline-flex"
            render={<a href="#contact" />}
            nativeButton={false}
          >
            Let&apos;s Connect
            <ArrowUpRight data-icon="inline-end" />
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  shape="pill"
                  className="lg:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader>
                <SheetTitle>{BRAND.name}</SheetTitle>
                <SheetDescription>{BRAND.tagline}</SheetDescription>
              </SheetHeader>
              <Separator />
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1 px-4"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex h-10 items-center rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto p-4">
                <Button
                  size="lg"
                  shape="pill"
                  className="w-full"
                  render={
                    <a href="#contact" onClick={() => setOpen(false)} />
                  }
                  nativeButton={false}
                >
                  Let&apos;s Connect
                  <ArrowUpRight data-icon="inline-end" />
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
