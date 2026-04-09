import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const highlights = [
  "Expert team with 10+ years of experience",
  "Agile development methodology",
  "24/7 technical support and maintenance",
  "Proven track record with Fortune 500 companies",
]

export function AboutSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 overflow-hidden w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Content */}
          <div className="text-center lg:text-left">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              About Us
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-4 mb-6 text-balance">
              Driving Digital Innovation Since 2014
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              At Saricino Graphic, we are passionate about transforming businesses through technology.
              Our team of skilled developers, designers, and IT specialists work together to deliver
              solutions that not only meet but exceed expectations.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We believe in building long-term partnerships with our clients, understanding their
              unique challenges, and crafting tailored solutions that drive real results.
            </p>

            <ul className="space-y-3 mb-10 text-left w-full">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex justify-center lg:justify-start">
              <Button
                asChild
                className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Link href="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Visual */}
          <div className="w-full max-w-[320px] sm:max-w-sm md:max-w-md mx-auto lg:max-w-lg">
            <div className="relative aspect-square">
              {/* Clipped so rotated cards don't bleed off screen */}
              <div className="absolute inset-0 overflow-hidden rounded-3xl">
                <div className="absolute inset-0 bg-primary/5 rounded-3xl transform rotate-3" />
                <div className="absolute inset-0 bg-secondary rounded-3xl transform -rotate-3" />
              </div>
              <div className="relative bg-card border border-border rounded-3xl p-5 sm:p-8 h-full flex flex-col justify-center">
                <div className="grid grid-cols-2 gap-3 sm:gap-6">
                  {[
                    { value: "500+", label: "Projects Completed" },
                    { value: "150+", label: "Clients Worldwide" },
                    { value: "50+", label: "Team Members" },
                    { value: "15+", label: "Industry Awards" },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center p-3 sm:p-6 bg-secondary/50 rounded-2xl">
                      <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">{stat.value}</div>
                      <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}