import Link from "next/link"
import { ArrowRight, Instagram, Linkedin, Mail, MapPin, PhoneCall } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "Contact", href: "/contact" },
  ]

  const studioLinks = [
    "Packaging Strategy",
    "Experience Design",
    "Material Innovation",
    "Lifecycle Audits",
    "Supply Chain Mapping",
  ]

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border/60 bg-gradient-to-br from-background via-secondary/35 to-accent/25 text-foreground">
      <div className="absolute inset-0 bg-grid-pattern opacity-40" aria-hidden="true" />
      <div className="floating-shapes" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="glass-panel relative -mt-24 flex flex-col gap-6 rounded-3xl border border-border/50 bg-background/85 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground">Partner with us</p>
            <h2 className="mt-3 max-w-xl text-2xl font-semibold text-foreground sm:text-3xl">
              Let’s architect packaging experiences that feel crafted, sustainable, and unmistakably premium.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground"
            >
              <Link href="/contact" className="inline-flex items-center">
                Book a strategy call
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="border border-border/60">
              <Link href="/contact">Download portfolio</Link>
            </Button>
          </div>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-5">
          <div className="space-y-5 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-primary/90 text-primary-foreground shadow-lg">
                <span className="text-lg font-semibold">BI</span>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold">Banaras Industries</p>
                <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Packaging atelier</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              We blend craft, technology, and sustainable intent to orchestrate packaging systems that elevate brands and
              protect what matters at every touchpoint.
            </p>
            <div className="flex gap-4">
              <Link
                href="https://www.linkedin.com/company/banaras-industries"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/60 text-muted-foreground transition hover:-translate-y-1 hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link
                href="https://www.instagram.com/banarasindustries"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/60 text-muted-foreground transition hover:-translate-y-1 hover:text-foreground"
              >
                <Instagram className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">Navigation</h3>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-muted-foreground transition hover:text-foreground"
                  >
                    <span className="inline-flex h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary via-accent to-secondary transition group-hover:scale-125" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">Studio</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {studioLinks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">Contact</h3>
            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4" />
                <div>
                  <p>B 11/64 A, Ahata Rohela</p>
                  <p>Bhelupur, Varanasi</p>
                  <p>Uttar Pradesh · 221001</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <PhoneCall className="h-4 w-4" />
                <a href="tel:+916284997201" className="transition hover:text-foreground">
                  +91 62849 97201
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4" />
                <a href="mailto:pardeep@banarasindustries.com" className="transition hover:text-foreground">
                  pardeep@banarasindustries.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border/40 pt-6 text-sm text-muted-foreground/90 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025 Banaras Industries. Crafted in Varanasi with sustainable intent.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Terms
            </Link>
            <Link href="mailto:pardeep@banarasindustries.com" className="hover:text-foreground">
              Supply partners
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
