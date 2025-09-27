"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, PhoneCall, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/products", label: "Products" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <nav className="fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-none">
        <div className="mx-auto flex max-w-7xl justify-center px-4 sm:px-6 lg:px-8">
          <div className="pointer-events-auto mt-6 w-full rounded-full border border-border/60 bg-background/70 px-4 py-2 shadow-lg shadow-foreground/10 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-6">
              <Link href="/" className="group flex items-center gap-3">
                <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-primary/90 text-primary-foreground shadow-lg">
                  <Image src="/banaraslogo.png" alt="Banaras Industries" fill className="object-cover" priority />
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold leading-none text-foreground">Banaras Industries</p>
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                    Packaging Atelier
                  </span>
                </div>
              </Link>

              <div className="hidden flex-1 items-center justify-center gap-10 md:flex">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="relative text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-foreground"
                  >
                    <span>{item.label}</span>
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 scale-x-0 rounded-full bg-gradient-to-r from-primary via-accent to-secondary transition-transform duration-300 group-hover:scale-x-100" />
                  </Link>
                ))}
              </div>

              <div className="hidden items-center gap-3 md:flex">
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="border border-border/70 bg-background/60 backdrop-blur"
                >
                  <Link href="/contact" className="inline-flex items-center">
                    <PhoneCall className="mr-2 h-4 w-4" />
                    Call team
                  </Link>
                </Button>
              </div>

              <div className="md:hidden">
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
                  {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="mx-auto mt-4 max-w-7xl px-4 sm:px-6 lg:px-8 md:hidden">
          <div className="glass-panel rounded-3xl border border-border/60 p-6">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Button asChild className="bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground">
                <Link href="/contact">Connect with the studio</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
