"use client"

import Link from "next/link"
import { ArrowRight, Heart, Lightbulb, Shield, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const values = [
	{
		icon: Lightbulb,
		title: "Inventive by design",
		description:
			"We translate insights into distinguished packaging narratives that stand apart on every shelf.",
	},
	{
		icon: Shield,
		title: "Precision assured",
		description:
			"Engineering rigor and quality governance ensure consistency across scale and seasons.",
	},
	{
		icon: Heart,
		title: "Planet-forward",
		description:
			"Material mapping and circular programs reduce footprint without diluting luxury.",
	},
	{
		icon: Users,
		title: "Partnership first",
		description:
			"High-touch collaboration keeps your teams aligned from concept to global roll-out.",
	},
]

const team = [
	{
		name: "Pardeep Kumar",
		role: "Founder & CEO",
		description:
			"Guides strategy and growth with 15+ years designing bold packaging ecosystems.",
	},
	{
		name: "Rajesh Sharma",
		role: "Head of Design",
		description:
			"Leads interdisciplinary teams crafting sensorial, brand-rich experiences.",
	},
	{
		name: "Priya Gupta",
		role: "Quality Director",
		description:
			"Champions zero-defect production and continuous improvement programs.",
	},
	{
		name: "Amit Singh",
		role: "Operations Director",
		description:
			"Architects resilient supply chains and global fulfillment frameworks.",
	},
]

const achievements = [
	{ figure: "17+", caption: "years orchestrating excellence" },
	{ figure: "500+", caption: "brands we safeguard" },
	{ figure: "1.2M", caption: "units shipped annually" },
	{ figure: "92%", caption: "materials sourced responsibly" },
]

export default function AboutPage() {
	return (
		<div className="space-y-24 pb-24 pt-28">
			<section className="relative overflow-hidden py-24 sm:py-28">
				<div
					className="absolute inset-0 aurora-sheen opacity-80"
					aria-hidden="true"
				/>
				<div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
					<div className="space-y-8 text-left">
						<Badge className="w-fit bg-primary/15 text-primary">
							Inside Banaras Industries
						</Badge>
						<h1 className="font-serif text-4xl leading-tight text-balance text-foreground sm:text-6xl">
							Crafting packaging worlds where form, function, and footprint move
							in harmony.
						</h1>
						<p className="max-w-3xl text-lg text-muted-foreground">
							Since 2008, we have been the silent collaborators behind iconic
							unboxing experiences, engineering sustainable systems that create
							lasting brand devotion.
						</p>
						<div className="flex flex-col gap-4 sm:flex-row">
							<Button
								asChild
								size="lg"
								className="bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground"
							>
								<Link href="/contact" className="inline-flex items-center">
									Explore our philosophy
									<ArrowRight className="ml-2 h-5 w-5" />
								</Link>
							</Button>
							<Button
								asChild
								size="lg"
								variant="outline"
								className="border-border/70 bg-background/70"
							>
								<Link href="/contact">Meet the leadership team</Link>
							</Button>
						</div>
						<div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
							{achievements.slice(0, 4).map((item) => (
								<div
									key={item.caption}
									className="rounded-3xl border border-border/40 bg-background/70 p-5 backdrop-blur"
								>
									<p className="text-2xl font-semibold text-foreground sm:text-3xl">
										{item.figure}
									</p>
									<p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
										{item.caption}
									</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			<section className="relative">
				<div className="absolute inset-0 bg-grid-pattern opacity-10" aria-hidden="true" />
				<div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
					<Card className="overflow-hidden border-border/40 bg-background/80 backdrop-blur">
						<CardContent className="grid gap-10 p-10 lg:grid-cols-[1.1fr_0.9fr]">
							<div className="space-y-6">
								<Badge className="bg-secondary/25 text-secondary-foreground">
									Manifesto
								</Badge>
								<h2 className="font-serif text-3xl text-foreground sm:text-4xl">
									We combine narrative thinking with operations mastery.
								</h2>
								<p className="text-lg text-muted-foreground">
									Our studio sits at the intersection of strategy, design, and
									manufacturing excellence. Every engagement begins with deep
									immersion to decode your brand, product constraints, logistics
									landscape, and sustainability targets.
								</p>
								<p className="text-lg text-muted-foreground">
									With that clarity, we choreograph 360° packaging programs that
									unlock production efficiency, reduce waste, and radiate the
									essence of your brand at every touchpoint.
								</p>
							</div>
							<div className="grid gap-6 text-sm text-muted-foreground">
								<div className="rounded-3xl border border-border/40 bg-background/70 p-6">
									<h3 className="text-base font-semibold text-foreground">
										Our mission
									</h3>
									<p className="mt-3 leading-relaxed">
										To design intelligent packaging ecosystems that protect,
										delight, and sustain.
									</p>
								</div>
								<div className="rounded-3xl border border-border/40 bg-background/70 p-6">
									<h3 className="text-base font-semibold text-foreground">
										Our vision
									</h3>
									<p className="mt-3 leading-relaxed">
										To be the most trusted packaging atelier in India, championing
										innovation and conscious growth for ambitious brands worldwide.
									</p>
								</div>
							</div>
						</CardContent>
					</Card>
				</div>
			</section>

			<section className="relative">
				<div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="mx-auto max-w-3xl text-center">
						<Badge className="mx-auto mb-4 bg-primary/15 text-primary">
							Values we live by
						</Badge>
						<h2 className="font-serif text-4xl text-foreground sm:text-5xl">
							The principles powering our studio
						</h2>
						<p className="mt-4 text-lg text-muted-foreground">
							These commitments guide every brief, prototype, and production run we
							deliver.
						</p>
					</div>

					<div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
						{values.map((value) => (
							<Card
								key={value.title}
								className="h-full border-border/40 bg-background/75 backdrop-blur"
							>
								<CardContent className="space-y-5 p-7 text-center">
									<div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-accent to-secondary text-primary-foreground shadow-lg">
										<value.icon className="h-6 w-6" />
									</div>
									<h3 className="text-lg font-semibold text-foreground">
										{value.title}
									</h3>
									<p className="text-sm leading-relaxed text-muted-foreground">
										{value.description}
									</p>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			<section className="relative overflow-hidden">
				<div
					className="absolute inset-0 bg-gradient-to-br from-secondary/30 via-background/85 to-accent/20"
					aria-hidden="true"
				/>
				<div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
					<div className="mb-12 text-center">
						<Badge className="bg-secondary/20 text-secondary-foreground">
							Leadership collective
						</Badge>
						<h2 className="mt-4 font-serif text-4xl text-foreground sm:text-5xl">
							The hands shaping our craft
						</h2>
						<p className="mt-4 text-lg text-muted-foreground">
							A multidisciplinary team of strategists, designers, engineers, and
							producers aligned under one atelier.
						</p>
					</div>

					<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
						{team.map((member) => (
							<Card
								key={member.name}
								className="border-border/40 bg-background/80 backdrop-blur"
							>
								<CardContent className="space-y-5 p-7 text-center">
									<div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary via-accent to-secondary text-primary-foreground">
										<Users className="h-10 w-10" />
									</div>
									<div className="space-y-1">
										<h3 className="text-lg font-semibold text-foreground">
											{member.name}
										</h3>
										<p className="text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
											{member.role}
										</p>
									</div>
									<p className="text-sm leading-relaxed text-muted-foreground">
										{member.description}
									</p>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			<section className="relative">
				<div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
					<div className="glass-panel rounded-3xl border border-border/40 p-12 text-center">
						<h2 className="font-serif text-4xl text-foreground sm:text-5xl">
							Let’s co-create the future of packaging.
						</h2>
						<p className="mt-6 text-lg text-muted-foreground">
							Bring us into your next initiative and unlock a collective of
							designers, engineers, and makers ready to build what’s next.
						</p>
						<div className="mt-6 flex flex-col justify-center gap-4 sm:flex-row">
							<Button
								asChild
								size="lg"
								className="bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground"
							>
								<Link href="/contact">Schedule immersion session</Link>
							</Button>
							<Button
								asChild
								size="lg"
								variant="outline"
								className="border-border/70 bg-background/70"
							>
								<Link href="/contact">Request credentials deck</Link>
							</Button>
						</div>
					</div>
				</div>
			</section>
		</div>
	)
}
