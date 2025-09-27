import { ArrowRight, Users, Target, Globe, Heart, Lightbulb, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function AboutPage() {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Continuously pushing the boundaries of packaging technology to deliver cutting-edge solutions.",
    },
    {
      icon: Shield,
      title: "Quality",
      description: "Uncompromising commitment to excellence in every product we design and manufacture.",
    },
    {
      icon: Heart,
      title: "Sustainability",
      description: "Dedicated to creating environmentally responsible packaging solutions for a better future.",
    },
    {
      icon: Users,
      title: "Partnership",
      description:
        "Building long-term relationships with clients through trust, transparency, and exceptional service.",
    },
  ]

  const team = [
    {
      name: "Pardeep Kumar",
      role: "Founder & CEO",
      description: "Visionary leader with 15+ years of experience in packaging industry and business development.",
      image: "/placeholder.svg?key=pardeep-kumar",
    },
    {
      name: "Rajesh Sharma",
      role: "Head of Design",
      description: "Creative director specializing in innovative packaging design and sustainable material solutions.",
      image: "/placeholder.svg?key=rajesh-sharma",
    },
    {
      name: "Priya Gupta",
      role: "Quality Manager",
      description: "Quality assurance expert ensuring every product meets the highest industry standards.",
      image: "/placeholder.svg?key=priya-gupta",
    },
    {
      name: "Amit Singh",
      role: "Operations Director",
      description: "Operations specialist optimizing production processes and supply chain management.",
      image: "/placeholder.svg?key=amit-singh",
    },
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4">About Us</Badge>
              <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-balance">
                Crafting the future of packaging
              </h1>
              <p className="text-xl text-muted-foreground mb-8 text-pretty">
                Since 2008, Banaras Industries has been at the forefront of packaging innovation, delivering exceptional
                solutions that protect products and elevate brands across industries.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg">
                  Our Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline">
                  Contact Us
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/placeholder.svg?key=about-hero"
                alt="Banaras Industries facility"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card className="p-8 border-0 shadow-lg">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h2 className="font-serif text-3xl font-bold mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  To provide innovative, sustainable, and cost-effective packaging solutions that protect products,
                  enhance brand value, and contribute to a more sustainable future for businesses and communities.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 border-0 shadow-lg">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <Globe className="h-8 w-8 text-primary" />
                </div>
                <h2 className="font-serif text-3xl font-bold mb-4">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  To become the leading packaging solutions provider in India, recognized for our innovation, quality,
                  and commitment to sustainability while fostering long-term partnerships with our clients.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-balance">Our core values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              The fundamental principles that guide our decisions, shape our culture, and drive our commitment to
              excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-balance">Meet our leadership team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              The experienced professionals driving innovation and excellence at Banaras Industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-12 w-12 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-balance">Our achievements</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">15+</div>
              <div className="text-muted-foreground">Years of Excellence</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Satisfied Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">1M+</div>
              <div className="text-muted-foreground">Packages Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Team Members</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
