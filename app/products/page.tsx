import { ArrowRight, Package, Factory, Leaf, Shield, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ProductsPage() {
  const productCategories = [
    {
      id: "corrugated",
      title: "Corrugated Boxes",
      description: "Durable and versatile corrugated packaging solutions for various industries.",
      products: [
        {
          name: "Standard Shipping Boxes",
          description: "Reliable corrugated boxes for e-commerce and retail shipping needs.",
          features: [
            "Multiple sizes available",
            "High crush strength",
            "Recyclable material",
            "Custom printing options",
          ],
          image: "/placeholder.svg?key=shipping-boxes",
        },
        {
          name: "Heavy-Duty Industrial Boxes",
          description: "Reinforced corrugated packaging for heavy industrial products.",
          features: ["Extra strength construction", "Moisture resistant", "Stackable design", "Custom dimensions"],
          image: "/placeholder.svg?key=industrial-boxes",
        },
        {
          name: "Food Grade Packaging",
          description: "FDA-approved corrugated boxes for food and beverage industries.",
          features: ["Food-safe materials", "Grease resistant", "Temperature stable", "Hygienic design"],
          image: "/placeholder.svg?key=food-packaging",
        },
      ],
    },
    {
      id: "flexible",
      title: "Flexible Packaging",
      description: "Innovative flexible packaging solutions for modern product requirements.",
      products: [
        {
          name: "Stand-Up Pouches",
          description: "Convenient and attractive pouches for food, cosmetics, and consumer goods.",
          features: ["Resealable options", "Barrier protection", "Custom graphics", "Various sizes"],
          image: "/placeholder.svg?key=stand-up-pouches",
        },
        {
          name: "Vacuum Bags",
          description: "High-barrier vacuum packaging for extended product shelf life.",
          features: ["Oxygen barrier", "Puncture resistant", "Clear visibility", "Heat sealable"],
          image: "/placeholder.svg?key=vacuum-bags",
        },
        {
          name: "Laminated Films",
          description: "Multi-layer films providing superior protection and presentation.",
          features: ["Multi-layer construction", "Custom thickness", "Print compatibility", "Chemical resistance"],
          image: "/placeholder.svg?key=laminated-films",
        },
      ],
    },
    {
      id: "rigid",
      title: "Rigid Packaging",
      description: "Sturdy rigid packaging solutions for premium products and industrial applications.",
      products: [
        {
          name: "Plastic Containers",
          description: "Durable plastic containers for various storage and packaging needs.",
          features: ["Chemical resistant", "Stackable design", "Tamper evident", "Multiple colors"],
          image: "/placeholder.svg?key=plastic-containers",
        },
        {
          name: "Metal Cans",
          description: "High-quality metal packaging for food, beverages, and industrial products.",
          features: ["Corrosion resistant", "Hermetic seal", "Recyclable", "Custom labeling"],
          image: "/placeholder.svg?key=metal-cans",
        },
        {
          name: "Glass Bottles",
          description: "Premium glass packaging for beverages, pharmaceuticals, and cosmetics.",
          features: ["Inert material", "Premium appearance", "Reusable", "Various shapes"],
          image: "/placeholder.svg?key=glass-bottles",
        },
      ],
    },
    {
      id: "sustainable",
      title: "Sustainable Solutions",
      description: "Eco-friendly packaging options that reduce environmental impact.",
      products: [
        {
          name: "Biodegradable Packaging",
          description: "Environmentally friendly packaging that naturally decomposes.",
          features: ["Compostable materials", "Biodegradable", "Plant-based", "Carbon neutral"],
          image: "/placeholder.svg?key=biodegradable-packaging",
        },
        {
          name: "Recycled Content Boxes",
          description: "Packaging made from high percentage of recycled materials.",
          features: ["Post-consumer content", "Recyclable", "Reduced footprint", "Cost effective"],
          image: "/placeholder.svg?key=recycled-boxes",
        },
        {
          name: "Reusable Containers",
          description: "Durable containers designed for multiple use cycles.",
          features: ["Long-lasting design", "Easy cleaning", "Stackable", "Brand customization"],
          image: "/placeholder.svg?key=reusable-containers",
        },
      ],
    },
  ]

  const features = [
    {
      icon: Shield,
      title: "Superior Protection",
      description: "Advanced materials and engineering ensure maximum product protection during storage and transit.",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly Options",
      description: "Sustainable packaging solutions that minimize environmental impact without compromising quality.",
    },
    {
      icon: Star,
      title: "Custom Design",
      description: "Tailored packaging designs that reflect your brand identity and meet specific requirements.",
    },
    {
      icon: Factory,
      title: "Industrial Grade",
      description: "Heavy-duty packaging solutions designed for demanding industrial and commercial applications.",
    },
  ]

  const industries = [
    { name: "Food & Beverage", count: "150+ Products" },
    { name: "E-commerce", count: "200+ Solutions" },
    { name: "Pharmaceuticals", count: "80+ Options" },
    { name: "Electronics", count: "120+ Variants" },
    { name: "Automotive", count: "90+ Products" },
    { name: "Cosmetics", count: "110+ Solutions" },
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4">Our Products</Badge>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-balance">
              Comprehensive packaging solutions for every need
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Discover our extensive range of high-quality packaging products designed to protect, preserve, and present
              your products in the best possible way.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2 text-sm">{feature.title}</h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="corrugated" className="w-full">
            <div className="text-center mb-12">
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-balance">Product categories</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty">
                Explore our diverse range of packaging solutions organized by category and application.
              </p>

              <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-2 lg:grid-cols-4">
                <TabsTrigger value="corrugated">Corrugated</TabsTrigger>
                <TabsTrigger value="flexible">Flexible</TabsTrigger>
                <TabsTrigger value="rigid">Rigid</TabsTrigger>
                <TabsTrigger value="sustainable">Sustainable</TabsTrigger>
              </TabsList>
            </div>

            {productCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="space-y-8">
                <div className="text-center mb-12">
                  <h3 className="font-serif text-3xl font-bold mb-4">{category.title}</h3>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{category.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.products.map((product, index) => (
                    <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md">
                      <div className="aspect-video bg-secondary/20 rounded-t-lg mb-4 overflow-hidden">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <CardHeader className="pb-4">
                        <CardTitle className="text-xl font-semibold">{product.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                        <div className="space-y-2">
                          <h4 className="font-medium text-sm">Key Features:</h4>
                          <ul className="grid grid-cols-2 gap-1 text-sm">
                            {product.features.map((feature, featureIndex) => (
                              <li key={featureIndex} className="flex items-center space-x-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                                <span className="text-muted-foreground">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex gap-2 pt-2">
                          <Button size="sm" className="flex-1" asChild>
                            <a href="/contact">Get Quote</a>
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                            Learn More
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

      {/* Industries Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-balance">Industry-specific solutions</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Specialized packaging products tailored for different industry requirements and regulations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Package className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{industry.name}</h3>
                  <p className="text-muted-foreground mb-4">{industry.count}</p>
                  <Button variant="outline" size="sm">
                    View Products
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-balance">Quality you can trust</h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty">
                Every product undergoes rigorous quality testing to ensure it meets our high standards and your specific
                requirements.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-foreground text-xs">✓</span>
                  </div>
                  <span>ISO 9001:2015 certified manufacturing processes</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-foreground text-xs">✓</span>
                  </div>
                  <span>Comprehensive material testing and validation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-foreground text-xs">✓</span>
                  </div>
                  <span>Regular quality audits and continuous improvement</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-foreground text-xs">✓</span>
                  </div>
                  <span>Compliance with international packaging standards</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/placeholder.svg?key=quality-assurance"
                alt="Quality assurance process"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
