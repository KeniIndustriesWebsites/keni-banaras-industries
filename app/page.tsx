"use client"

import Link from "next/link"
import { ArrowRight, Leaf, ShieldCheck, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const products = [
	{
		name: "Corrugated Boxes",
		description: "Durable shipping and storage solutions",
		image: "/corrugated-cardboard-boxes-stacked.jpg",
		category: "Shipping",
	},
	{
		name: "Food Packaging",
		description: "Safe, hygienic food-grade containers",
		image: "/modern-food-packaging-containers.jpg",
		category: "Food & Beverage",
	},
	{
		name: "Pharmaceutical Boxes",
		description: "Secure medical product packaging",
		image: "/pharmaceutical-packaging-boxes-white-clean.jpg",
		category: "Healthcare",
	},
	{
		name: "E-commerce Mailers",
		description: "Branded shipping envelopes and bags",
		image: "/ecommerce-shipping-mailers-branded.jpg",
		category: "E-commerce",
	},
	{
		name: "Luxury Gift Boxes",
		description: "Premium presentation packaging",
		image: "/luxury-gift-boxes-elegant-premium.jpg",
		category: "Retail",
	},
	{
		name: "Industrial Packaging",
		description: "Heavy-duty protection for machinery",
		image: "/industrial-packaging-heavy-duty-crates.jpg",
		category: "Industrial",
	},
	{
		name: "Cosmetic Packaging",
		description: "Elegant beauty product containers",
		image: "/cosmetic-packaging-elegant-beauty-containers.jpg",
		category: "Beauty",
	},
	{
		name: "Electronics Packaging",
		description: "Anti-static protective packaging",
		image: "/electronics-packaging-anti-static-foam.jpg",
		category: "Electronics",
	},
	{
		name: "Textile Packaging",
		description: "Garment and fabric protection",
		image: "/textile-packaging-garment-bags-clothing.jpg",
		category: "Fashion",
	},
	{
		name: "Automotive Parts",
		description: "Specialized automotive packaging",
		image: "/automotive-parts-packaging-specialized-containers.jpg",
		category: "Automotive",
	},
	{
		name: "Eco-Friendly Boxes",
		description: "Sustainable biodegradable options",
		image: "/eco-friendly-packaging-sustainable-green-boxes.jpg",
		category: "Sustainable",
	},
	{
		name: "Custom Inserts",
		description: "Protective foam and cardboard inserts",
		image: "/custom-packaging-inserts-foam-protective.jpg",
		category: "Custom",
	},
]

const pillars = [
	{
		icon: Sparkles,
		title: "Signature Brand Moments",
		description:
			"Sophisticated forms, tactile finishes, and vibrant storytelling deliver unboxing moments your customers never forget.",
	},
	{
		icon: ShieldCheck,
		title: "Engineered Protection",
		description:
			"Finite element analysis and field testing ensure every pack is structurally sound from factory line to final mile.",
	},
	{
		icon: Leaf,
		title: "Circular Sustainability",
		description:
			"Material intelligence, smart nesting, and closed-loop programs reduce footprint without compromising luxury.",
	},
]

const milestones = [
	{
		label: "Discovery",
		detail: "Immersion workshops uncover aspiration, logistics, and sustainability targets.",
	},
	{
		label: "Vision Sprint",
		detail: "Rapid prototyping translates insights into three distinct narrative directions.",
	},
	{
		label: "Engineering",
		detail: "Structural CAD, testing, and supplier alignment lock in quality, cost, and speed.",
	},
	{
		label: "Launch Ops",
		detail: "Production onboarding, kitting, and freight orchestration keep every touchpoint on tempo.",
	},
]

const heroStats = [
	{ figure: "500+", label: "brands protected" },
	{ figure: "32%", label: "average waste saved" },
	{ figure: "42", label: "global material partners" },
	{ figure: "4.9★", label: "client satisfaction" },
]

export default function HomePage() {
	return (
		<div className="space-y-24 pb-24">
			<section className="relative overflow-hidden py-32 sm:py-40">
				<div className="absolute inset-0 aurora-sheen opacity-70" aria-hidden="true" />
				<div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
					<div className="space-y-8">
						<Badge className="w-fit bg-primary/15 text-primary">
							Bespoke Packaging Atelier
						</Badge>
						<h1 className="font-serif text-4xl leading-tight text-balance text-foreground sm:text-6xl">
							Packaging ecosystems crafted for premium brands with sustainable ambition.
						</h1>
						<p className="max-w-xl text-lg text-muted-foreground">
							Banaras Industries choreographs concept-to-warehouse systems that elevate perception, safeguard product
							integrity, and create measurable impact through sustainable innovation.
						</p>
						<div className="flex flex-col gap-4 sm:flex-row">
										<Button
											asChild
											size="lg"
											className="bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground"
										>
											<Link href="/contact" className="inline-flex items-center">
												Explore the studio
												<ArrowRight className="ml-2 h-5 w-5" />
											</Link>
										</Button>
										<Button
											asChild
											size="lg"
											variant="outline"
											className="border-border/70 bg-background/70 backdrop-blur hover:bg-background"
										>
											<Link href="/contact">Request a materials audit</Link>
										</Button>
						</div>
						<div className="glass-panel grid grid-cols-2 gap-6 rounded-3xl p-6 sm:grid-cols-4">
							{heroStats.map((item) => (
								<div key={item.label} className="space-y-1">
									<p className="text-2xl font-semibold text-foreground sm:text-3xl">{item.figure}</p>
									<p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{item.label}</p>
								</div>
							))}
						</div>
					</div>

					<div className="relative">
						<div className="sunset-ring absolute inset-0 rounded-[3rem] bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20" />
						<div className="relative h-full rounded-[3rem] border border-border/50 bg-background/80 p-6 shadow-2xl backdrop-blur">
							<div className="h-full rounded-[2.5rem] bg-cover bg-center" style={{ backgroundImage: "url('/modern-packaging-production-line-with-quality-cont.jpg')" }} />
						</div>
					</div>
				</div>
			</section>

			<section className="relative">
				<div className="absolute inset-0 bg-grid-pattern opacity-10" aria-hidden="true" />
				<div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="mx-auto max-w-3xl text-center">
						<Badge className="mx-auto mb-4 bg-secondary/20 text-secondary-foreground">How we build the extraordinary</Badge>
						<h2 className="font-serif text-4xl font-semibold text-balance sm:text-5xl">
							Signature disciplines that blend artistry with engineering
						</h2>
						<p className="mt-4 text-lg text-muted-foreground">
							Our multidisciplinary team balances narrative thinking with structural rigor to shape meaningful, scalable
							packaging systems.
						</p>
					</div>

					<div className="mt-16 grid gap-8 lg:grid-cols-3">
						{pillars.map((pillar) => (
							<Card key={pillar.title} className="group h-full border-border/50 bg-background/70 backdrop-blur">
								<CardContent className="space-y-6 p-8">
									<div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-accent to-secondary text-primary-foreground shadow-lg">
										<pillar.icon className="h-6 w-6" />
									</div>
									<div className="space-y-3">
										<h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
											{pillar.title}
										</h3>
										<p className="text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
									</div>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			<section className="relative">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
						<div className="max-w-xl space-y-4">
							<Badge className="bg-primary/15 text-primary">Immersive product gallery</Badge>
							<h2 className="font-serif text-4xl font-semibold text-balance sm:text-5xl">
								Modular collections tuned to diverse industries
							</h2>
							<p className="text-lg text-muted-foreground">
								From temperature-controlled logistics to couture presentation, our modular systems adapt to the
								velocities and regulations of your market.
							</p>
						</div>
									<Button asChild variant="ghost" className="h-11 rounded-full border border-border/60 px-6">
										<Link href="/contact" className="inline-flex items-center">
											View all case studies
											<ArrowRight className="ml-2 h-4 w-4" />
										</Link>
									</Button>
					</div>

					<div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{products.slice(0, 6).map((product) => (
							<Card key={product.name} className="group overflow-hidden border-border/50 bg-background/80 backdrop-blur">
								<div className="relative overflow-hidden rounded-b-[3rem] rounded-t-3xl">
									<img
										src={product.image || "/placeholder.svg"}
										alt={product.name}
										className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
									<Badge className="absolute left-4 top-4 rounded-full bg-background/70 text-foreground backdrop-blur">
										{product.category}
									</Badge>
								</div>
								<CardContent className="space-y-3 p-6">
									<h3 className="text-lg font-semibold text-foreground">{product.name}</h3>
									<p className="text-sm text-muted-foreground">{product.description}</p>
														<Button asChild variant="ghost" className="h-9 w-fit gap-2 px-4 text-sm text-primary">
															<Link href="/contact" className="inline-flex items-center">
																Learn more
																<ArrowRight className="h-4 w-4" />
															</Link>
														</Button>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			<section className="relative overflow-hidden">
				<div className="absolute inset-0 bg-gradient-to-br from-secondary/30 via-background/80 to-accent/20" aria-hidden="true" />
				<div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-4 py-16 sm:px-6 lg:flex-row lg:py-20 lg:px-8">
					<div className="max-w-xl space-y-6">
						<Badge className="bg-secondary/20 text-secondary-foreground">Operational choreography</Badge>
						<h2 className="font-serif text-4xl font-semibold text-balance sm:text-5xl">
							A four-beat framework that keeps ambition and execution in sync
						</h2>
						<p className="text-lg text-muted-foreground">
							Every engagement is anchored by a holistic blueprint that interlocks storytelling, performance, and supply
							chain resilience.
						</p>
					</div>

					<div className="glass-panel relative flex-1 flex-col rounded-3xl border border-border/50 bg-background/75 p-8">
						<div className="absolute -left-6 top-8 hidden h-20 w-20 rounded-full bg-gradient-to-br from-primary via-accent to-secondary opacity-40 blur-2xl md:block" />
						<div className="space-y-6">
							{milestones.map((milestone, index) => (
								<div key={milestone.label} className="relative pl-10">
									<div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-background/80 text-sm font-semibold text-primary">
										{String(index + 1).padStart(2, "0")}
									</div>
									<h3 className="text-lg font-semibold text-foreground">{milestone.label}</h3>
									<p className="text-sm text-muted-foreground">{milestone.detail}</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			<section className="relative">
				<div className="aurora-sheen absolute inset-0 opacity-50" aria-hidden="true" />
				<div className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
					<div className="glass-panel rounded-3xl border border-border/50 p-12 text-center">
						<h2 className="font-serif text-4xl font-semibold text-balance sm:text-5xl">
							Ready to orchestrate your next generation packaging ecosystem?
						</h2>
						<p className="mt-6 text-lg text-muted-foreground">
							Share your roadmap and we’ll align a cross-functional squad to explore concepts, materials, and scale-up
							strategies tailored to your operations.
						</p>
						<div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
											<Button
												asChild
												size="lg"
												className="bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground"
											>
												<Link href="/contact" className="inline-flex items-center">
													Start a project workshop
													<ArrowRight className="ml-2 h-5 w-5" />
												</Link>
											</Button>
											<Button asChild size="lg" variant="outline" className="border-border/70 bg-background/70">
												<Link href="/contact">Download capability deck</Link>
											</Button>
						</div>
					</div>
				</div>
			</section>
		</div>
	)
}
