"use client"

import { ArrowRight, Shield, CheckCircle, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState, useEffect } from "react"

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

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

  return (
    <div className="pt-16">
      {/* Hero Section with Enhanced Animations */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 hover:scale-105"
          style={{
            backgroundImage: `url('/modern-industrial-packaging-facility-with-sophisti.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse" />
          <div className="absolute bottom-32 right-20 w-24 h-24 bg-primary/20 rounded-full blur-lg animate-bounce" />
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full blur-md animate-ping" />
        </div>

        <div
          className={`relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur-sm">
            ✨ Premium Packaging Solutions
          </Badge>
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-balance">
            Innovative packaging for the
            <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent"> future</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto text-pretty">
            Banaras Industries delivers cutting-edge packaging solutions that protect your products and elevate your
            brand presence with sustainable innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white/90 text-black hover:bg-white backdrop-blur-sm transition-all duration-300 hover:scale-105"
            >
              Explore Solutions
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/50 text-white hover:bg-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:scale-105"
            >
              Get Quote
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-secondary/20 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-balance">Our core principles</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Three fundamental values that drive innovation and excellence in everything we create.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="h-8 w-8" />,
                title: "Innovation Excellence",
                description:
                  "Pioneering sustainable packaging technologies that meet tomorrow's challenges while delivering exceptional performance today.",
              },
              {
                icon: <Shield className="h-8 w-8" />,
                title: "Quality Assurance",
                description:
                  "Rigorous quality control processes ensure every package meets the highest standards of durability and protection.",
              },
              {
                icon: <CheckCircle className="h-8 w-8" />,
                title: "Sustainable Future",
                description:
                  "Committed to eco-friendly materials and processes that protect both your products and our planet.",
              },
            ].map((principle, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 bg-white/50 backdrop-blur-sm border-white/20 hover:bg-white/70 hover:scale-105"
              >
                <CardContent className="p-8 text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:rotate-6 transition-transform duration-300 shadow-lg">
                    <div className="text-white">{principle.icon}</div>
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">{principle.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{principle.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-background to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary">Our Product Range</Badge>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-balance">
              Comprehensive packaging solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              From corrugated boxes to specialized industrial packaging, we offer a complete range of solutions tailored
              to your industry needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-500 overflow-hidden bg-white/80 backdrop-blur-sm hover:bg-white hover:scale-105"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Badge className="absolute top-3 right-3 bg-white/90 text-primary">{product.category}</Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-105">
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Innovation Section with Enhanced Visuals */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-balance">
              Combining innovation, durability and efficiency
            </h2>
          </div>

          <div className="relative group">
            <img
              src="/sophisticated-packaging-design-studio-with-modern-.jpg"
              alt="Innovation in packaging"
              className="w-full rounded-3xl shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-3xl" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white max-w-4xl px-6">
                <p className="text-xl md:text-2xl mb-6 text-pretty font-light">
                  Banaras Industries leads the transformation in packaging solutions, offering sustainable and
                  innovative products that serve businesses across diverse industries with cutting-edge technology.
                </p>
                <Button className="bg-white/90 text-black hover:bg-white backdrop-blur-sm transition-all duration-300 hover:scale-105">
                  Discover Innovation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Happy Clients", icon: "👥" },
              { number: "15+", label: "Years Experience", icon: "🏆" },
              { number: "1M+", label: "Packages Delivered", icon: "📦" },
              { number: "99%", label: "Client Satisfaction", icon: "⭐" },
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-6xl mb-2 group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
                <div className="text-4xl md:text-5xl font-bold mb-2 group-hover:scale-105 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-primary-foreground/90 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-20 bg-gradient-to-br from-secondary/30 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/20">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-balance">
              Ready to transform your packaging?
            </h2>
            <p className="text-xl mb-8 text-muted-foreground text-pretty">
              Get in touch with our experts to explore how we can transform your packaging needs into competitive
              advantages with innovative solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-105">
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105 bg-transparent"
              >
                View Portfolio
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
