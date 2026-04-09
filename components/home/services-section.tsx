import Link from "next/link"
import { Globe, Smartphone, Cloud, Users, Shield, Code, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Custom, responsive websites and web applications built with cutting-edge technologies for optimal performance.",
    href: "/services#web-development",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications that deliver seamless user experiences on any device.",
    href: "/services#mobile-apps",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migration services to optimize your operations and reduce costs.",
    href: "/services#cloud-solutions",
  },
  {
    icon: Users,
    title: "IT Consulting",
    description: "Strategic technology consulting to align your IT infrastructure with your business objectives.",
    href: "/services#it-consulting",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security solutions to protect your data, systems, and digital assets from threats.",
    href: "/services#cybersecurity",
  },
  {
    icon: Code,
    title: "Custom Software",
    description: "Tailored software solutions designed to address your unique business challenges and workflows.",
    href: "/services#custom-software",
  },
]

export function ServicesSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-card/50 overflow-hidden w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            Our Services
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-4 mb-6 text-balance">
            Comprehensive IT Solutions for Your Business
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We offer a full spectrum of technology services to help your business thrive in the digital age.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group bg-card border-border hover:border-primary/30 transition-all duration-300"
            >
              <CardContent className="p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed text-sm sm:text-base">{service.description}</p>
                <Link
                  href={service.href}
                  className="inline-flex items-center text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10 sm:mt-12">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full sm:w-auto border-border hover:bg-secondary"
          >
            <Link href="/services">
              View All Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>

      </div>
    </section>
  )
}