import type { Metadata } from "next"
import { CheckCircle2, Target, Eye, Lightbulb, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { CTASection } from "@/components/home/cta-section"

export const metadata: Metadata = {
  title: "About Us | Saricino Graphic",
  description: "Learn about Saricino Graphic - our mission, vision, values, and the team behind our innovative IT solutions.",
}

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We constantly explore new technologies and approaches to deliver cutting-edge solutions.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work closely with our clients, treating their challenges as our own.",
  },
  {
    icon: CheckCircle2,
    title: "Excellence",
    description: "We maintain the highest standards in everything we do, from code to customer service.",
  },
  {
    icon: Target,
    title: "Results-Driven",
    description: "We focus on delivering measurable outcomes that impact your bottom line.",
  },
]

const milestones = [
  { year: "2014", event: "Company Founded", description: "Started with a team of 3 passionate developers" },
  { year: "2016", event: "First Major Client", description: "Secured our first Fortune 500 contract" },
  { year: "2018", event: "Cloud Services Launch", description: "Expanded into cloud solutions and consulting" },
  { year: "2020", event: "Global Expansion", description: "Opened offices in Europe and Asia" },
  { year: "2022", event: "500+ Projects", description: "Reached milestone of 500 successful projects" },
  { year: "2024", event: "Industry Recognition", description: "Named Top IT Solutions Provider" },
]

const team = [
  { name: "James Mitchell", role: "CEO & Founder", initials: "JM" },
  { name: "Sarah Chen", role: "CTO", initials: "SC" },
  { name: "David Rodriguez", role: "Head of Development", initials: "DR" },
  { name: "Emily Watson", role: "Creative Director", initials: "EW" },
  { name: "Michael Kim", role: "Head of Operations", initials: "MK" },
  { name: "Lisa Thompson", role: "Client Relations", initials: "LT" },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">About Us</span>
            <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-balance">
              Building Tomorrow&apos;s Technology Today
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Since 2014, Saricino Graphic has been at the forefront of digital innovation, 
              helping businesses transform their operations through cutting-edge technology solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary text-sm font-medium tracking-wider uppercase">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
                A Decade of Digital Excellence
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  What started as a small team of passionate developers in a garage has grown into 
                  a leading IT solutions provider serving clients across the globe. Our journey has 
                  been defined by a relentless pursuit of excellence and innovation.
                </p>
                <p>
                  Today, with over 50 talented professionals, we continue to push the boundaries of 
                  what&apos;s possible in technology. From web and mobile development to cloud solutions 
                  and cybersecurity, we offer comprehensive services that address the full spectrum 
                  of our clients&apos; digital needs.
                </p>
                <p>
                  Our success is measured not by the number of projects we complete, but by the 
                  lasting impact we create for our clients. We take pride in building partnerships 
                  that stand the test of time.
                </p>
              </div>
            </div>
            
            {/* Stats Card */}
            <div className="relative">
              <div className="bg-card border border-border rounded-3xl p-10">
                <div className="grid grid-cols-2 gap-8">
                  {[
                    { value: "10+", label: "Years Experience" },
                    { value: "500+", label: "Projects Delivered" },
                    { value: "50+", label: "Team Members" },
                    { value: "99%", label: "Client Satisfaction" },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center p-6 bg-secondary/50 rounded-2xl">
                      <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-card border-border">
              <CardContent className="p-10">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Target className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To empower businesses of all sizes with innovative technology solutions that 
                  drive growth, enhance efficiency, and create sustainable competitive advantages 
                  in an ever-evolving digital landscape.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border">
              <CardContent className="p-10">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Eye className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the world&apos;s most trusted technology partner, recognized for our 
                  commitment to innovation, quality, and client success. We envision a future 
                  where every business can harness the full power of technology.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">Our Values</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
              The Principles That Guide Us
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="text-center p-8 rounded-2xl bg-card border border-border">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      

      {/* Team Section */}
      

      {/* CTA */}
      <CTASection />
    </>
  )
}
