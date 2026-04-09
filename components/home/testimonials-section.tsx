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

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 overflow-hidden w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            Testimonials
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-4 mb-6 text-balance">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Don&apos;t just take our word for it. Here&apos;s what our clients have to say about working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.author} className="bg-card border-border">
              <CardContent className="p-6 sm:p-8">
                <Quote className="h-8 w-8 sm:h-10 sm:w-10 text-primary/20 mb-5" />
                <p className="text-foreground leading-relaxed mb-6 text-sm sm:text-base">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-semibold text-base sm:text-lg">
                      {testimonial.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm sm:text-base">{testimonial.author}</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  )
}