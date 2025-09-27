"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle, Lightbulb, Package, Recycle, Settings, Shield, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const services = [
	{
		icon: Package,
		title: "Signature Packaging Design",
		description:
			" narrative-rich design sprints that translate brand essence into dimensional packaging experiences.",
		features: ["Brand immersion", "Prototype lab", "Conversion-focused UX", "CMF strategy"],
	},
	{
		icon: Settings,
		title: "Structural Engineering",
		description: "Precision engineered forms for durability, efficiency, and manufacturability at scale.",
		features: ["CAD development", "Performance testing", "Material pairing", "Production onboarding"],
	},
	{
		icon: Recycle,
		title: "Sustainability Advisory",
		description: "Lifecycle audits and circular systems that reduce waste while protecting profitability.",
		features: ["Material mapping", "Waste reduction", "Closed-loop logistics", "Compliance reporting"],
	},
	{
		icon: Lightbulb,
		title: "Innovation Lab",
		description: "Future-forward R&D exploring tactile, smart, and connected packaging opportunities.",
		features: ["Smart packaging", "AR experiences", "Material innovation", "Cross-industry insight"],
	},
	{
		icon: Shield,
		title: "Quality & Compliance",
		description: "End-to-end governance that safeguards consistency, regulations, and performance benchmarks.",
		features: ["Quality playbooks", "Audit programs", "Regulatory readiness", "Risk mitigation"],
	},
	{
		icon: Truck,
		title: "Logistics Integration",
		description: "Global fulfillment, inventory orchestration, and on-demand kitting to scale launches smoothly.",
		features: ["Kitting hubs", "Inventory visibility", "Freight optimization", "Global partner network"],
	},
]

const processSteps = [
	{
		step: "01",
		title: "Immersion",
		description:
			"Stakeholder workshops unpack customer journeys, performance demands, and sustainability mandates.",
	},
	{
		step: "02",
		title: "Visioning",
		description: "We map opportunities and rapidly prototype directional concepts vetted across functions.",
	},
	{
		step: "03",
		title: "Engineering",
		description: "CAD, testing, and supplier orchestration ensure the vision is production ready and resilient.",
	},
	{
		step: "04",
		title: "Activation",
		description:
			"We choreograph manufacturing launch, quality assurance, and distribution for seamless go-live.",
	},
]

export default function ServicesPage() {
	return (
		<div className="space-y-24 pb-24 pt-28">
			<section className="relative overflow-hidden py-24 sm:py-28">
				<div className="absolute inset-0 aurora-sheen opacity-70" aria-hidden="true" />
				<div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
					<Badge className="mx-auto mb-4 bg-primary/15 text-primary">Our service orchestra</Badge>
					<h1 className="font-serif text-4xl text-balance text-foreground sm:text-6xl">
						Strategy, design, engineering, and logistics under one packaging atelier.
					</h1>
					<p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
						We assemble dedicated squads that align your internal teams, suppliers, and fulfillment partners to
						deliver packaging programs that are beautiful, efficient, and sustainable.
					</p>
					<div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
						<Button
							asChild
							size="lg"
							className="bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground"
						>
							<Link href="/contact" className="inline-flex items-center">
								Build a service blueprint
								<ArrowRight className="ml-2 h-5 w-5" />
							</Link>
						</Button>
						<Button asChild size="lg" variant="outline" className="border-border/70 bg-background/70">
							<Link href="/contact">Download capability overview</Link>
						</Button>
					</div>
				</div>
			</section>

			<section className="relative">
				<div className="absolute inset-0 bg-grid-pattern opacity-10" aria-hidden="true" />
				<div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
						{services.map((service) => (
							<Card
								key={service.title}
								className="group h-full border-border/40 bg-background/80 backdrop-blur"
							>
								<CardHeader className="space-y-4 pb-0">
									<div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-accent to-secondary text-primary-foreground shadow-lg">
										<service.icon className="h-6 w-6" />
									</div>
									<CardTitle className="text-xl text-foreground group-hover:text-primary transition">
										{service.title}
									</CardTitle>
								</CardHeader>
								<CardContent className="space-y-6 pt-6">
									<p className="text-sm leading-relaxed text-muted-foreground">
										{service.description}
									</p>
									<ul className="space-y-2 text-sm text-muted-foreground">
										{service.features.map((feature) => (
											<li key={feature} className="flex items-center gap-2">
												<CheckCircle className="h-4 w-4 text-primary" />
												<span>{feature}</span>
											</li>
										))}
									</ul>
									<Button asChild variant="ghost" className="w-full justify-between">
										<Link href="/contact" className="inline-flex items-center justify-between">
											Explore engagement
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
				<div
					className="absolute inset-0 bg-gradient-to-br from-secondary/30 via-background/80 to-accent/20"
					aria-hidden="true"
				/>
				<div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
					<div className="mb-12 text-center">
						<Badge className="bg-secondary/20 text-secondary-foreground">Our method</Badge>
						<h2 className="mt-4 font-serif text-4xl text-foreground sm:text-5xl">
							A proven cadence for breakthrough packaging
						</h2>
						<p className="mt-4 text-lg text-muted-foreground">
							We choreograph each engagement through a four-beat framework that keeps pace with your
							milestones while maintaining creative and operational excellence.
						</p>
					</div>

					<div className="glass-panel grid gap-10 rounded-3xl border border-border/40 bg-background/75 p-10 md:grid-cols-2">
						{processSteps.map((step) => (
							<div key={step.step} className="relative pl-12">
								<div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/80 text-sm font-semibold text-primary">
									{step.step}
								</div>
								<h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{step.description}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>

			<section className="relative">
				<div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
					<Card className="border-border/40 bg-background/80 backdrop-blur">
						<CardContent className="grid gap-10 p-12 lg:grid-cols-[1.2fr_0.8fr]">
							<div className="space-y-6">
								<Badge className="bg-primary/15 text-primary">Why teams choose us</Badge>
								<h2 className="font-serif text-3xl text-foreground sm:text-4xl">
									Adaptive teams aligned to your launch timelines.
								</h2>
								<p className="text-lg text-muted-foreground">
									We embed cross-functional specialists that sync with your marketing, product, and
									operations rhythms so every initiative hits the market with precision.
								</p>
								<div className="grid gap-4 sm:grid-cols-2">
									{[
										"Dedicated project studio",
										"On-site pilot support",
										"Supplier enablement",
										"Analytics and reporting",
									].map((item) => (
										<div
											key={item}
											className="rounded-3xl border border-border/40 bg-background/70 p-5 text-sm text-muted-foreground"
										>
											<strong className="mb-2 block text-foreground">{item}</strong>
											Tailored playbooks and enablement keep all stakeholders in lockstep.
										</div>
									))}
								</div>
							</div>
							<div className="flex flex-col justify-between rounded-3xl border border-dashed border-border/50 p-8 text-center">
								<div className="space-y-3">
									<h3 className="text-lg font-semibold text-foreground">
										Let’s co-create your service mix
									</h3>
									<p className="text-sm text-muted-foreground">
										Share your objectives and we’ll map a phased program aligned with budget and speed
										to market.
									</p>
								</div>
								<div className="mt-6 flex flex-col gap-3">
									<Button className="bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground" asChild>
										<Link href="/contact">Schedule a discovery call</Link>
									</Button>
									<Button variant="outline" className="border-border/70 bg-background/70" asChild>
										<Link href="/contact">View benchmark case studies</Link>
									</Button>
								</div>
							</div>
						</CardContent>
					</Card>
				</div>
			</section>
		</div>
	)
}
