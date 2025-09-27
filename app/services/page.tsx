import { ArrowRight, Package, Recycle, Settings, Truck, CheckCircle, Lightbulb, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function ServicesPage() {
  const services = [
    {
      icon: Package,
      title: "Custom Packaging Design",
      description: "Tailored packaging solutions designed specifically for your products and brand requirements.",
      features: [
        "Brand-aligned designs",
        "Product-specific engineering",
        "Prototype development",
        "Material optimization",
      ],
      image: "/placeholder.svg?key=custom-packaging",
    },
    {
      icon: Settings,
      title: "Industrial Packaging Solutions",
      description: "Heavy-duty packaging for industrial applications requiring maximum protection and durability.",
      features: [
        "Heavy machinery packaging",
        "Chemical-resistant materials",
        "Temperature control",
        "Shock absorption",
      ],
      image: "/placeholder.svg?key=industrial-packaging",
    },
    {
      icon: Recycle,
      title: "Sustainable Materials",
      description: "Eco-friendly packaging options that reduce environmental impact without compromising quality.",
      features: ["Biodegradable materials", "Recyclable designs", "Reduced carbon footprint", "Sustainable sourcing"],
      image: "/placeholder.svg?key=sustainable-materials",
    },
    {
      icon: Lightbulb,
      title: "Design Consultation",
      description: "Expert guidance to optimize your packaging strategy for cost-effectiveness and performance.",
      features: ["Cost analysis", "Material selection", "Design optimization", "Regulatory compliance"],
      image: "/placeholder.svg?key=design-consultation",
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Comprehensive testing and quality control to ensure your packaging meets the highest standards.",
      features: ["Stress testing", "Quality certification", "Performance validation", "Compliance verification"],
      image: "/placeholder.svg?key=quality-assurance",
    },
    {
      icon: Truck,
      title: "Logistics Support",
      description: "End-to-end logistics solutions to streamline your packaging and distribution processes.",
      features: ["Supply chain optimization", "Inventory management", "Just-in-time delivery", "Global shipping"],
      image: "/placeholder.svg?key=logistics-support",
    },
  ]

  const processSteps = [
    {
      step: "01",
      title: "Consultation",
      description:
        "We begin with a detailed consultation to understand your specific packaging requirements and challenges.",
    },
    {
      step: "02",
      title: "Design & Development",
      description: "Our expert team creates custom designs and develops prototypes tailored to your needs.",
    },
    {
      step: "03",
      title: "Testing & Validation",
      description: "Rigorous testing ensures your packaging meets all quality and performance standards.",
    },
    {
      step: "04",
      title: "Production & Delivery",
      description: "Efficient production and reliable delivery ensure your packaging arrives on time and ready to use.",
    },
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4">Our Services</Badge>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-balance">
              Comprehensive packaging solutions for every need
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              From custom design to sustainable materials, we offer a complete range of packaging services to help your
              business succeed in today's competitive marketplace.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md">
                <CardHeader className="pb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <service.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="ghost"
                    className="w-full justify-between group-hover:bg-primary group-hover:text-primary-foreground"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-balance">Our proven process</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              A systematic approach that ensures every project delivers exceptional results from concept to completion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-primary-foreground">{step.step}</span>
                </div>
                <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
