import { Zap, Target, Clock, HeartHandshake, Lightbulb, Award } from "lucide-react"

const features = [
  {
    icon: Target,
    title: "Client-Focused Approach",
    description: "We prioritize understanding your unique needs and deliver solutions tailored to your business goals.",
  },
  {
    icon: Zap,
    title: "Cutting-Edge Technology",
    description: "We leverage the latest technologies and best practices to build future-proof solutions.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "Our agile methodology ensures projects are delivered on schedule without compromising quality.",
  },
  {
    icon: HeartHandshake,
    title: "Dedicated Support",
    description: "Our team provides round-the-clock support to ensure your systems run smoothly.",
  },
  {
    icon: Lightbulb,
    title: "Innovative Solutions",
    description: "We think outside the box to create unique solutions that give you a competitive edge.",
  },
  {
    icon: Award,
    title: "Proven Excellence",
    description: "Our track record of successful projects and satisfied clients speaks for itself.",
  },
]

export function WhyChooseUsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-card/50 overflow-hidden w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            Why Choose Us
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-4 mb-6 text-balance">
            What Sets Us Apart
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We combine technical expertise with a commitment to excellence, delivering results that matter.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-6 sm:p-8 rounded-2xl bg-background border border-border hover:border-primary/30 transition-all duration-300 overflow-hidden"
            >
              <span className="absolute top-4 right-4 sm:top-6 sm:right-6 text-5xl sm:text-6xl font-bold text-primary/5 group-hover:text-primary/10 transition-colors select-none pointer-events-none">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="relative">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}