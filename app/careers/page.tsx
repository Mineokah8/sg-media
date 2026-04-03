import type { Metadata } from "next"
import Link from "next/link"
import { 
  MapPin, Clock, Briefcase, ArrowRight, 
  Heart, Zap, Users, Coffee, Laptop, Globe
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Careers | Saricino Graphic",
  description: "Join our team of talented professionals. Explore exciting career opportunities at Saricino Graphic.",
}

const benefits = [
  { icon: Laptop, title: "Remote-First", description: "Work from anywhere in the world" },
  { icon: Heart, title: "Health Benefits", description: "Comprehensive medical, dental, and vision" },
  { icon: Zap, title: "Learning Budget", description: "Annual budget for courses and conferences" },
  { icon: Coffee, title: "Wellness Perks", description: "Gym membership and mental health support" },
  { icon: Users, title: "Team Events", description: "Regular team retreats and social activities" },
  { icon: Globe, title: "Flexible Hours", description: "Work when you're most productive" },
]

const openPositions = [
  {
    id: "senior-frontend",
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "Remote / San Francisco",
    type: "Full-time",
    description: "We're looking for an experienced frontend developer to lead our web application development.",
  },
  {
    id: "backend-engineer",
    title: "Backend Engineer",
    department: "Engineering",
    location: "Remote / New York",
    type: "Full-time",
    description: "Join our backend team to build scalable APIs and microservices.",
  },
  {
    id: "ux-designer",
    title: "UX/UI Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    description: "Create beautiful, intuitive interfaces for our clients' digital products.",
  },
  {
    id: "project-manager",
    title: "Technical Project Manager",
    department: "Operations",
    location: "San Francisco",
    type: "Full-time",
    description: "Lead cross-functional teams to deliver complex technology projects.",
  },
  {
    id: "devops-engineer",
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Build and maintain our cloud infrastructure and CI/CD pipelines.",
  },
  {
    id: "intern-developer",
    title: "Software Development Intern",
    department: "Engineering",
    location: "San Francisco / Remote",
    type: "Internship",
    description: "Gain hands-on experience working alongside our senior developers.",
  },
]

const testimonials = [
  {
    quote: "Working at Saricino has been the highlight of my career. The culture of innovation and support is unmatched.",
    author: "Alex Thompson",
    role: "Senior Developer, 3 years",
  },
  {
    quote: "The team truly values work-life balance. I've never felt more productive or appreciated in my career.",
    author: "Maria Santos",
    role: "UX Designer, 2 years",
  },
]

export default function CareersPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">Careers</span>
            <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-balance">
              Join Our Team of Innovators
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Be part of a team that&apos;s shaping the future of technology. We&apos;re always looking for 
              talented individuals who share our passion for excellence and innovation.
            </p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <a href="#positions">
                View Open Positions
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary text-sm font-medium tracking-wider uppercase">Our Culture</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
                Where Great People Do Great Work
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  At Saricino Graphic, we believe that the best work comes from happy, empowered 
                  teams. We&apos;ve built a culture that values creativity, collaboration, and 
                  continuous learning.
                </p>
                <p>
                  Our team spans the globe, united by a shared mission to deliver exceptional 
                  technology solutions. We celebrate diversity, encourage open communication, 
                  and support each other&apos;s growth.
                </p>
                <p>
                  Whether you&apos;re a seasoned professional or just starting your career, 
                  you&apos;ll find opportunities to learn, lead, and make a real impact.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="p-6 rounded-2xl bg-card border border-border">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <benefit.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Employee Testimonials */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">Life at Saricino</span>
            <h2 className="text-3xl font-bold mt-4">What Our Team Says</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.author} className="bg-background border-border">
                <CardContent className="p-8">
                  <p className="text-foreground leading-relaxed mb-6">&ldquo;{testimonial.quote}&rdquo;</p>
                  <div>
                    <div className="font-semibold">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="positions" className="py-24 scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">Open Positions</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
              Find Your Next Opportunity
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Explore our current openings and find a role that matches your skills and ambitions.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-4">
            {openPositions.map((position) => (
              <Link 
                key={position.id}
                href={`/careers/${position.id}`}
                className="block group"
              >
                <Card className="bg-card border-border hover:border-primary/30 transition-all">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                          {position.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1 mb-3">
                          {position.description}
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1.5">
                            <Briefcase className="h-4 w-4" />
                            {position.department}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="h-4 w-4" />
                            {position.location}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock className="h-4 w-4" />
                            {position.type}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* Internship CTA */}
          <div className="mt-16 text-center">
            <div className="inline-block p-8 rounded-2xl bg-card border border-border max-w-2xl">
              <h3 className="text-xl font-semibold mb-3">Graduate & Internship Programs</h3>
              <p className="text-muted-foreground mb-6">
                Starting your career? We offer comprehensive internship and graduate programs 
                designed to help you grow and succeed in the tech industry.
              </p>
              <Button variant="outline" className="border-border hover:bg-secondary">
                Learn More About Our Programs
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Application CTA */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Don&apos;t See the Right Role?</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We&apos;re always on the lookout for exceptional talent. Send us your resume and 
              we&apos;ll reach out when a suitable opportunity arises.
            </p>
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/contact">
                Submit Your Resume
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
