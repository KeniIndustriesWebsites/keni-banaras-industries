"use client"

import Link from "next/link"
import { ArrowRight, Factory, Leaf, Package, Shield, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const productCategories = [
	{
		id: "corrugated",
		title: "Corrugated Systems",
		description:
			"Engineered corrugated formats balancing strength, stackability, and brand expression.",
		products: [
			{
				name: "Standard Shipping Boxes",
				description:
					"Reliable corrugated boxes for e-commerce and retail shipping needs.",
				features: [
					"Multi-depth options",
					"High crush strength",
					"Recyclable material",
					"Ink optimization",
				],
				image: "/corrugated-cardboard-boxes-stacked.jpg",
			},
			{
				name: "Heavy-Duty Industrial",
				description: "Reinforced corrugated packaging for heavy industrial products.",
				features: [
					"Moisture barriers",
					"Shock absorption",
					"Custom inserts",
					"Pallet optimization",
				],
				image: "/industrial-packaging-heavy-duty-crates.jpg",
			},
			{
				name: "Food Grade",
				description:
					"FDA compliant corrugated formats built for perishables and quick service brands.",
				features: [
					"Food-safe inks",
					"Grease resistant",
					"Temperature stable",
					"Tamper cues",
				],
				image: "/modern-food-packaging-containers.jpg",
			},
		],
	},
	{
		id: "flexible",
		title: "Flexible Packaging",
		description: "Lightweight, high-barrier formats tuned for modern omnichannel retail.",
		products: [
			{
				name: "Stand-up Pouches",
				description: "Versatile pouches with premium finishes for FMCG and beauty.",
				features: [
					"Resealable",
					"Custom gussets",
					"Gloss + matte",
					"High color fidelity",
				],
				image: "/cosmetic-packaging-elegant-beauty-containers.jpg",
			},
			{
				name: "Vacuum Packs",
				description:
					"Barrier-first solutions extending shelf life for perishables and pharma.",
				features: [
					"Multi-layer films",
					"Oxygen control",
					"Laser scoring",
					"Tamper evidence",
				],
				image: "/pharmaceutical-packaging-boxes-white-clean.jpg",
			},
			{
				name: "Laminated Wraps",
				description: "Custom laminations pairing sustainability with performance.",
				features: [
					"Mono-material",
					"Compostable options",
					"High tensile strength",
					"Digital personalization",
				],
				image: "/eco-friendly-packaging-sustainable-green-boxes.jpg",
			},
		],
	},
	{
		id: "rigid",
		title: "Rigid Forms",
		description: "Luxury rigid constructions for couture retail, gifting, and limited editions.",
		products: [
			{
				name: "Drawer Boxes",
				description:
					"Premium drawer systems with magnetic closures and layered reveals.",
				features: [
					"Foil stamping",
					"Custom inserts",
					"Recycled boards",
					"Soft-touch wraps",
				],
				image: "/luxury-gift-boxes-elegant-premium.jpg",
			},
			{
				name: "Presentation Kits",
				description: "Multi-tier experiences for sampling and influencer outreach.",
				features: [
					"Modular trays",
					"Magnetic closures",
					"Interactive reveals",
					"Smart device integration",
				],
				image: "/sophisticated-packaging-design-studio-with-modern-.jpg",
			},
			{
				name: "Protective Cases",
				description:
					"High impact protection for technology, automotive, and instrumentation.",
				features: [
					"CNC foam",
					"Weather resistant",
					"Reusable hardware",
					"Serialized tracking",
				],
				image: "/electronics-packaging-anti-static-foam.jpg",
			},
		],
	},
	{
		id: "sustainable",
		title: "Sustainable Collection",
		description: "Circular packaging architectures reducing waste and carbon intensity.",
		products: [
			{
				name: "Biodegradable Series",
				description: "Plant-based substrates designed to return to the earth safely.",
				features: [
					"Certified compostable",
					"Zero PFAS",
					"Print ready",
					"Short-run friendly",
				],
				image: "/eco-friendly-packaging-sustainable-green-boxes.jpg",
			},
			{
				name: "Recycled Fiber",
				description:
					"High post-consumer content options without aesthetic compromise.",
				features: [
					"80% PCR",
					"Premium texture",
					"Water-based inks",
					"Circular sourcing",
				],
				image: "/corrugated-cardboard-boxes-stacked.jpg",
			},
			{
				name: "Reusable Systems",
				description:
					"Durable packaging designed for multiple life cycles and reverse logistics.",
				features: [
					"RFID tracking",
					"Easy refurbishment",
					"Brand refresh kits",
					"Lifecycle analytics",
				],
				image: "/custom-packaging-inserts-foam-protective.jpg",
			},
		],
	},
]

const differentiators = [
	{
		icon: Shield,
		title: "Quality benchmarked",
		description:
			"Lab-tested for compression, transit, temperature, and shelf performance across industries.",
	},
	{
		icon: Leaf,
		title: "Sustainably sourced",
		description:
			"Partnerships with global material innovators to provide greener alternatives at scale.",
	},
	{
		icon: Star,
		title: "Brand elevated",
		description:
			"CMF expertise ensures tactile finishes and visual storytelling remain uncompromised.",
	},
	{
		icon: Factory,
		title: "Manufacturing ready",
		description:
			"Supplier integration and digital specs handoff accelerate production timelines.",
	},
]

const industries = [
	{ name: "Beauty & Wellness", stat: "160+ bespoke SKUs" },
	{ name: "Food & Beverage", stat: "210+ certified formats" },
	{ name: "Pharmaceuticals", stat: "90+ compliant packs" },
	{ name: "Luxury Retail", stat: "75+ couture collections" },
	{ name: "Electronics", stat: "130+ protective kits" },
	{ name: "Automotive", stat: "95+ component solutions" },
]

export default function ProductsPage() {
	return (
		<div className="space-y-24 pb-24 pt-28">
			<section className="relative overflow-hidden py-24 sm:py-28">
				<div
					className="absolute inset-0 aurora-sheen opacity-70"
					aria-hidden="true"
				/>
				<div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
					<Badge className="mx-auto mb-4 bg-primary/15 text-primary">
						Collections catalog
					</Badge>
					<h1 className="font-serif text-4xl text-balance text-foreground sm:text-6xl">
						Tailored packaging architectures engineered for performance and
						distinction.
					</h1>
					<p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
						Choose from modular systems or commission bespoke builds. Each
						collection is backed by rigorous testing, conscious sourcing, and
						end-to-end launch support.
					</p>
					<div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
						<Button
							asChild
							size="lg"
							className="bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground"
						>
							<Link href="/contact">Request curated samples</Link>
						</Button>
						<Button
							asChild
							size="lg"
							variant="outline"
							className="border-border/70 bg-background/70"
						>
							<Link href="/contact">Consult a packaging strategist</Link>
						</Button>
					</div>
				</div>
			</section>

			<section className="relative">
				<div
					className="absolute inset-0 bg-grid-pattern opacity-10"
					aria-hidden="true"
				/>
				<div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<Tabs defaultValue="corrugated" className="w-full">
						<div className="flex flex-col gap-8 lg:flex-row lg:justify-between lg:gap-16">
							<div className="max-w-xl space-y-4">
								<h2 className="font-serif text-4xl text-foreground sm:text-5xl">
									Collections built for every moment
								</h2>
								<p className="text-lg text-muted-foreground">
									Explore curated sets or mix modules to create a hybrid
									solution tuned to your product journey.
								</p>
							</div>
							<TabsList className="grid w-full max-w-xl grid-cols-2 rounded-full border border-border/40 bg-background/70 p-1 backdrop-blur lg:max-w-sm">
								{productCategories.map((category) => (
									<TabsTrigger
										key={category.id}
										value={category.id}
										className="rounded-full text-sm"
									>
										{category.title.split(" ")[0]}
									</TabsTrigger>
								))}
							</TabsList>
						</div>

						{productCategories.map((category) => (
							<TabsContent
								key={category.id}
								value={category.id}
								className="relative mt-12 space-y-10"
							>
								<div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
									<div className="space-y-4">
										<Badge className="bg-secondary/20 text-secondary-foreground">
											{category.title}
										</Badge>
										<p className="text-lg text-muted-foreground">
											{category.description}
										</p>
									</div>
									<div className="rounded-3xl border border-border/40 bg-background/75 p-6 text-sm text-muted-foreground">
										<h3 className="text-base font-semibold text-foreground">
											Modular toolkit
										</h3>
										<p className="mt-2 leading-relaxed">
											Begin with our proven base formats and tailor finishes,
											inserts, certifications, and supply chain programs to
											match your roadmap.
										</p>
									</div>
								</div>

								<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
									{category.products.map((product) => (
										<Card
											key={product.name}
											className="group overflow-hidden border-border/40 bg-background/80 backdrop-blur"
										>
											<div className="relative overflow-hidden rounded-b-[3rem] rounded-t-3xl">
												<img
													src={product.image || "/placeholder.svg"}
													alt={product.name}
													className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
												/>
												<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
											</div>
											<CardHeader className="space-y-2 pb-2">
												<CardTitle className="text-lg text-foreground">
													{product.name}
												</CardTitle>
												<p className="text-sm text-muted-foreground">
													{product.description}
												</p>
											</CardHeader>
											<CardContent className="space-y-4">
												<div className="space-y-2 text-sm text-muted-foreground">
													<span className="font-medium text-foreground">
														Toolkit includes:
													</span>
													<ul className="grid grid-cols-2 gap-2">
														{product.features.map((feature) => (
															<li key={feature} className="flex items-center gap-2">
																<span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary via-accent to-secondary" />
																{feature}
															</li>
														))}
													</ul>
												</div>
												<div className="flex gap-3">
													<Button size="sm" className="flex-1" asChild>
														<Link href="/contact">Get quotation</Link>
													</Button>
													<Button
														size="sm"
														variant="outline"
														className="flex-1 border-border/60 bg-background/70"
														asChild
													>
														<Link href="/contact">Prototype sample</Link>
													</Button>
												</div>
											</CardContent>
										</Card>
									))}
								</div>
							</TabsContent>
						))}
					</Tabs>
				</div>
			</section>

			<section className="relative overflow-hidden">
				<div
					className="absolute inset-0 bg-gradient-to-br from-secondary/25 via-background/85 to-accent/25"
					aria-hidden="true"
				/>
				<div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
					<div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
						<div className="space-y-5">
							<Badge className="bg-secondary/20 text-secondary-foreground">
								Why choose our catalog
							</Badge>
							<h2 className="font-serif text-4xl text-foreground sm:text-5xl">
								Purpose-built to protect product and planet
							</h2>
							<p className="text-lg text-muted-foreground">
								We invest in material R&D, advanced testing, and supplier alignment
								so you can launch with confidence and scale responsibly.
							</p>
						</div>
						<div className="glass-panel rounded-3xl border border-border/40 bg-background/75 p-8">
							<div className="grid gap-6 sm:grid-cols-2">
								{differentiators.map((item) => (
									<div key={item.title} className="space-y-3">
										<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-accent to-secondary text-primary-foreground">
											<item.icon className="h-5 w-5" />
										</div>
										<h3 className="text-base font-semibold text-foreground">
											{item.title}
										</h3>
										<p className="text-sm leading-relaxed text-muted-foreground">
											{item.description}
										</p>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</section>

			<section className="relative">
				<div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
					<Card className="border-border/40 bg-background/80 backdrop-blur">
						<CardContent className="grid gap-10 p-12 lg:grid-cols-[1fr_1fr]">
							<div className="space-y-5">
								<Badge className="bg-primary/15 text-primary">
									Industry alignments
								</Badge>
								<h2 className="font-serif text-3xl text-foreground sm:text-4xl">
									Tailored kits for the markets you serve
								</h2>
								<p className="text-lg text-muted-foreground">
									Our category specialists co-create industry playbooks so your
									packaging streamlines compliance, speed, and customer delight.
								</p>
							</div>
							<div className="grid gap-4 sm:grid-cols-2">
								{industries.map((industry) => (
									<div
										key={industry.name}
										className="rounded-3xl border border-border/40 bg-background/75 p-6 text-sm text-muted-foreground"
									>
										<p className="text-base font-semibold text-foreground">
											{industry.name}
										</p>
										<p className="mt-2">{industry.stat}</p>
									</div>
								))}
							</div>
						</CardContent>
					</Card>
				</div>
			</section>
		</div>
	)
}
