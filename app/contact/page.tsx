import { Mail, MapPin, Phone, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function ContactPage() {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email Us",
      description: "Send us your inquiries and we'll respond within 24 hours.",
      contact: "pardeep@banarasindustries.com",
      action: "Send Email",
    },
    {
      icon: Phone,
      title: "Call Us",
      description: "Speak directly with our packaging experts for immediate assistance.",
      contact: "+91 98765 43210",
      action: "Call Now",
    },
  ]

  const officeInfo = [
    {
      title: "Head Office",
      address: "B 11/64 A, Ahata Rohela, Bhelupur, Varanasi, Uttar Pradesh, 221001",
      hours: "Monday - Saturday: 9:00 AM - 6:00 PM",
      phone: "+91 98765 43210",
      email: "pardeep@banarasindustries.com",
    },
  ]

  const faqs = [
    {
      question: "What is your minimum order quantity?",
      answer:
        "Our minimum order quantities vary by product type. For standard products, we typically require orders of 500-1000 units. Custom products may have different minimums based on complexity.",
    },
    {
      question: "How long does production take?",
      answer:
        "Standard products are usually ready within 7-10 business days. Custom packaging solutions may take 2-4 weeks depending on design complexity and order size.",
    },
    {
      question: "Do you offer samples?",
      answer:
        "Yes, we provide samples for most of our products. Sample costs may apply and will be credited toward your first order above our minimum quantity.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept bank transfers, checks, and for established customers, we offer credit terms. Payment terms are typically 30% advance and 70% before dispatch.",
    },
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4">Contact Us</Badge>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-balance">
              Let's discuss your packaging needs
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Our packaging experts are ready to help you find the perfect solution for your business. Get in touch
              today for personalized service and competitive pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {contactMethods.map((method, index) => (
              <Card key={index} className="text-center p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <method.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{method.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{method.description}</p>
                  <p className="font-medium mb-4">{method.contact}</p>
                  <Button className="w-full">
                    {method.action}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Office Information */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-balance">Visit our office</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Located in the heart of Varanasi, our facility combines modern technology with traditional craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              {officeInfo.map((office, index) => (
                <Card key={index} className="p-8 border-0 shadow-lg">
                  <CardHeader className="p-0 mb-6">
                    <CardTitle className="text-2xl font-semibold">{office.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium mb-1">Address</p>
                        <p className="text-muted-foreground leading-relaxed">{office.address}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Clock className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium mb-1">Business Hours</p>
                        <p className="text-muted-foreground">{office.hours}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Phone className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium mb-1">Phone</p>
                        <p className="text-muted-foreground">{office.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Mail className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium mb-1">Email</p>
                        <p className="text-muted-foreground">{office.email}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bg-secondary/20 rounded-2xl p-8 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-semibold mb-4">Interactive Map</h3>
                <p className="text-muted-foreground mb-6">
                  Find us easily with detailed directions and nearby landmarks.
                </p>
                <Button>
                  View on Google Maps
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-balance">Frequently asked questions</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Quick answers to common questions about our products and services.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6 border-0 shadow-md">
                <CardContent className="p-0">
                  <h3 className="text-lg font-semibold mb-3">{faq.question}</h3>
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
