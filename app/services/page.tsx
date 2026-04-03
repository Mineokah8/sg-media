import type { Metadata } from "next"
import Link from "next/link"
import { 
  Globe, Smartphone, Cloud, Users, Shield, Code,
  CheckCircle2, ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CTASection } from "@/components/home/cta-section"

export const metadata: Metadata = {
  title: "Services | Saricino Graphic",
  description: "Explore our comprehensive IT services including web development, mobile apps, cloud solutions, IT consulting, and cybersecurity.",
}

const services = [
  {
    id: "web-development",
    icon: Globe,
    title: "Web Development",
    description: "Custom, responsive websites and web applications built with cutting-edge technologies.",
    fullDescription: "We create powerful web solutions that combine stunning design with robust functionality. From simple landing pages to complex enterprise applications, our team delivers websites that drive results.",
    features: [
      "Custom website design and development",
      "E-commerce solutions",
      "Progressive Web Apps (PWA)",
      "Content Management Systems",
      "API development and integration",
      "Performance optimization",
    ],
  },
  {
    id: "mobile-apps",
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications that deliver seamless user experiences.",
    fullDescription: "Reach your customers wherever they are with mobile apps that combine beautiful design with powerful functionality. We develop for both iOS and Android platforms.",
    features: [
      "Native iOS and Android development",
      "Cross-platform solutions (React Native, Flutter)",
      "UI/UX design for mobile",
      "App Store optimization",
      "Push notifications and analytics",
      "Ongoing maintenance and updates",
    ],
  },
  {
    id: "cloud-solutions",
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migration services to optimize your operations.",
    fullDescription: "Leverage the power of the cloud to scale your business, reduce costs, and improve flexibility. We provide end-to-end cloud services from strategy to implementation.",
    features: [
      "Cloud migration strategy",
      "AWS, Azure, and Google Cloud",
      "Infrastructure as Code (IaC)",
      "Serverless architecture",
      "Cloud cost optimization",
      "24/7 monitoring and support",
    ],
  },
  {
    id: "it-consulting",
    icon: Users,
    title: "IT Consulting",
    description: "Strategic technology consulting to align your IT infrastructure with business objectives.",
    fullDescription: "Make informed technology decisions with our expert consulting services. We help you develop IT strategies that support your business goals and drive growth.",
    features: [
      "IT strategy development",
      "Technology assessment",
      "Digital transformation",
      "Process automation",
      "Vendor selection and management",
      "Project management",
    ],
  },
  {
    id: "cybersecurity",
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security solutions to protect your data, systems, and digital assets.",
    fullDescription: "Protect your business from evolving cyber threats with our comprehensive security services. We provide proactive protection and rapid response capabilities.",
    features: [
      "Security assessments and audits",
      "Penetration testing",
      "Security monitoring (SIEM)",
      "Incident response planning",
      "Compliance management (GDPR, HIPAA)",
      "Security awareness training",
    ],
  },
  {
    id: "custom-software",
    icon: Code,
    title: "Custom Software Development",
    description: "Tailored software solutions designed to address your unique business challenges.",
    fullDescription: "When off-the-shelf solutions don't fit, we build custom software that does. Our development team creates scalable, maintainable applications tailored to your needs.",
    features: [
      "Business process automation",
      "Enterprise software development",
      "Legacy system modernization",
      "SaaS product development",
      "Integration services",
      "Quality assurance and testing",
    ],
  },
]

const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description: "We start by understanding your business, goals, and challenges through in-depth consultations.",
  },
  {
    step: "02",
    title: "Strategy",
    description: "Our team develops a comprehensive plan tailored to your specific needs and objectives.",
  },
  {
    step: "03",
    title: "Development",
    description: "We bring your vision to life using agile methodologies and cutting-edge technologies.",
  },
  {
    step: "04",
    title: "Delivery",
    description: "We ensure smooth deployment and provide ongoing support for long-term success.",
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">Our Services</span>
            <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-balance">
              Comprehensive IT Solutions for Every Need
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From web development to cybersecurity, we offer a full range of IT services 
              designed to help your business thrive in the digital age.
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid lg:grid-cols-2 gap-16 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {service.fullDescription}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <Link href="/contact">
                      Get Started
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
                
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <Card className="bg-card border-border">
                    <CardContent className="p-10">
                      <div className="aspect-video bg-secondary/50 rounded-xl flex items-center justify-center">
                        <service.icon className="h-24 w-24 text-primary/20" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">Our Process</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
              How We Work
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Our proven methodology ensures consistent delivery of high-quality solutions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step) => (
              <div key={step.step} className="relative p-8 rounded-2xl bg-background border border-border">
                <span className="text-6xl font-bold text-primary/10 absolute top-4 right-4">
                  {step.step}
                </span>
                <div className="relative">
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">Technologies</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
              Tools We Master
            </h2>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "React", "Next.js", "Node.js", "Python", "TypeScript",
              "AWS", "Azure", "Docker", "Kubernetes", "PostgreSQL",
              "MongoDB", "GraphQL", "Tailwind CSS", "Flutter", "Swift"
            ].map((tech) => (
              <div
                key={tech}
                className="px-6 py-3 rounded-full bg-secondary text-foreground text-sm font-medium hover:bg-primary/10 hover:text-primary transition-colors"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  )
}
