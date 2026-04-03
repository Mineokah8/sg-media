import { Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    quote: "Saricino Graphic transformed our outdated systems into a modern, efficient platform. Their team's expertise and dedication exceeded our expectations.",
    author: "Sarah Johnson",
    role: "CEO",
    company: "TechVentures Inc.",
  },
  {
    quote: "The mobile app they developed for us increased our customer engagement by 200%. Professional, responsive, and highly skilled team.",
    author: "Michael Chen",
    role: "CTO",
    company: "RetailMax",
  },
  {
    quote: "Their cybersecurity solutions gave us peace of mind. They identified vulnerabilities we didn't know existed and implemented robust protections.",
    author: "Emily Rodriguez",
    role: "IT Director",
    company: "FinanceFirst",
  },
]

const clientLogos = [
  "TechCorp",
  "InnovateLabs",
  "DigitalPro",
  "CloudBase",
  "DataSync",
  "NextGen",
]

export function TestimonialsSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6 text-balance">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Don&apos;t just take our word for it. Here&apos;s what our clients have to say about working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.author} className="bg-card border-border">
              <CardContent className="p-8">
                <Quote className="h-10 w-10 text-primary/20 mb-6" />
                <p className="text-foreground leading-relaxed mb-8">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold text-lg">
                      {testimonial.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Client Logos */}
        <div className="border-t border-border pt-16">
          <p className="text-center text-muted-foreground mb-10">Trusted by leading companies worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-12">
            {clientLogos.map((logo) => (
              <div
                key={logo}
                className="text-2xl font-bold text-muted-foreground/30 hover:text-muted-foreground/50 transition-colors"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
