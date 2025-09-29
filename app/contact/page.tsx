"use client"

import Link from "next/link"
import { ArrowRight, Clock, Mail, MapPin, PhoneCall } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const contactMethods = [
	{
		icon: Mail,
		title: "Email our strategists",
		description: "Detailed briefs, RFPs, and partnership opportunities.",
		contact: "pardeep@banarasindustries.com",
		cta: "Compose email",
		href: "mailto:pardeep@banarasindustries.com",
	},
	{
		icon: PhoneCall,
		title: "Schedule a call",
		description: "Book time with our team for urgent requirements.",
		contact: "+91 62849 97201",
		cta: "Call now",
		href: "tel:+916284997201",
	},
]

const faqs = [
	{
		question: "What details should I include in my brief?",
		answer:
			"Share product dimensions, target markets, sustainability objectives, volume estimates, and any timelines we should align with.",
	},
	{
		question: "Do you manage global fulfillment?",
		answer:
			"Yes. We orchestrate production, kitting, and distribution across multiple continents with vetted partners.",
	},
	{
		question: "Can you support rapid launches?",
		answer:
			"Our agile studio model can spin up fast-track squads with accelerators for prototyping and approvals.",
	},
	{
		question: "What is the minimum engagement?",
		answer:
			"Retainers typically start at 3-month engagements; single projects are scoped based on complexity and timeline.",
	},
]

export default function ContactPage() {
	return (
		<div className="space-y-24 pb-24 pt-28">
			<section className="relative overflow-hidden py-24 sm:py-28">
				<div className="absolute inset-0 aurora-sheen opacity-70" aria-hidden="true" />
				<div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
					<Badge className="mx-auto mb-4 bg-primary/15 text-primary">
						Connect with our studio
					</Badge>
					<h1 className="font-serif text-4xl text-balance text-foreground sm:text-6xl">
						Let’s co-create packaging experiences that feel unmistakably yours.
					</h1>
					<p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
						Share your ambitions and we’ll align the right strategists, designers, engineers, and
						production partners to bring them to life.
					</p>
					<div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
						<Button
							asChild
							size="lg"
							className="bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground"
						>
							<Link href="/contact">Start a discovery project</Link>
						</Button>
						<Button
							asChild
							size="lg"
							variant="outline"
							className="border-border/70 bg-background/70"
						>
							<Link href="/contact">Download intake checklist</Link>
						</Button>
					</div>
				</div>
			</section>

			<section className="relative">
				<div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
					<div className="grid gap-8 md:grid-cols-2">
						{contactMethods.map((method) => (
							<Card
								key={method.title}
								className="border-border/40 bg-background/80 backdrop-blur"
							>
								<CardContent className="space-y-5 p-8 text-center">
									<div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-accent to-secondary text-primary-foreground">
										<method.icon className="h-6 w-6" />
									</div>
									<h3 className="text-xl font-semibold text-foreground">
										{method.title}
									</h3>
									<p className="text-sm text-muted-foreground">
										{method.description}
									</p>
									<p className="text-base font-medium text-foreground">
										{method.contact}
									</p>
									<Button asChild className="w-full">
										<a href={method.href}>
											{method.cta}
											<ArrowRight className="ml-2 h-4 w-4" />
										</a>
									</Button>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			<section className="relative overflow-hidden">
				<div
					className="absolute inset-0 bg-gradient-to-br from-secondary/30 via-background/85 to-accent/25"
					aria-hidden="true"
				/>
				<div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
					<div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
						<div className="space-y-5">
							<Badge className="bg-secondary/20 text-secondary-foreground">
								Studio headquarters
							</Badge>
							<h2 className="font-serif text-4xl text-foreground sm:text-5xl">
								Varanasi roots, global reach
							</h2>
							<p className="text-lg text-muted-foreground">
								Our atelier synthesizes heritage craftsmanship with advanced automation,
								enabling us to support clients from Varanasi to Vancouver.
							</p>
							<div className="rounded-3xl border border-border/40 bg-background/75 p-6 text-left text-sm text-muted-foreground">
								<div className="flex gap-3">
									<MapPin className="mt-1 h-5 w-5 text-primary" />
									<div>
										<p className="text-base font-semibold text-foreground">
											Banaras Industries
										</p>
										<p>B 11/64 A, Ahata Rohela</p>
										<p>Bhelupur, Varanasi</p>
										<p>Uttar Pradesh · 221001</p>
									</div>
								</div>
								<div className="mt-5 flex gap-3">
									<Clock className="mt-1 h-5 w-5 text-primary" />
									<div>
										<p className="text-base font-semibold text-foreground">
											Studio hours
										</p>
										<p>Monday - Saturday · 9:00 AM to 6:00 PM IST</p>
									</div>
								</div>
							</div>
						</div>
						<Card className="border-border/40 bg-background/80 backdrop-blur">
							<CardHeader>
								<CardTitle className="text-lg text-foreground">
									Plan your visit
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-5 text-sm text-muted-foreground">
								<p>
									We’re minutes away from Varanasi Junction and 35 minutes from Lal Bahadur
									Shastri International Airport. Share your itinerary and our hospitality desk
									will coordinate logistics.
								</p>
								<div className="space-y-3">
									<Button
										variant="ghost"
										className="w-full border border-border/60 bg-background/70"
									>
										View location on Google Maps
									</Button>
									<Button
										variant="outline"
										className="w-full border-border/70 bg-background/70"
									>
										Arrange studio tour
									</Button>
								</div>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			<section className="relative">
				<div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
					<div className="glass-panel rounded-3xl border border-border/40 p-10">
						<div className="mb-10 text-center">
							<Badge className="bg-primary/15 text-primary">FAQs</Badge>
							<h2 className="mt-4 font-serif text-4xl text-foreground sm:text-5xl">
								Answers before we begin
							</h2>
							<p className="mt-4 text-lg text-muted-foreground">
								A snapshot of how we collaborate. Need something else? Send your question
								along with your brief.
							</p>
						</div>
						<div className="space-y-6">
							{faqs.map((faq) => (
								<Card
									key={faq.question}
									className="border-border/40 bg-background/75 backdrop-blur"
								>
									<CardContent className="space-y-3 p-6">
										<h3 className="text-base font-semibold text-foreground">
											{faq.question}
										</h3>
										<p className="text-sm text-muted-foreground">
											{faq.answer}
										</p>
									</CardContent>
								</Card>
							))}
						</div>
					</div>
				</div>
			</section>
		</div>
	)
}
