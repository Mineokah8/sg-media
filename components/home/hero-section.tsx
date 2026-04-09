import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-background pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Left Content */}
          <div className="flex-1 w-full text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-tight mb-6">
              <span className="text-primary">Powering Your Digital</span>
              <br />
              <span className="text-primary">Transformation</span>
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0">
              Saricino Graphic is a trusted IT solutions provider offering reliable web development,
              mobile apps, cloud services, and cybersecurity for businesses of all sizes. We help
              organizations improve efficiency, streamline operations, and drive growth through
              secure, scalable, and customer-focused solutions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 h-12 sm:h-14 px-8 rounded-lg"
              >
                <Link href="/contact">
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto h-12 sm:h-14 px-8 rounded-lg border-2 border-foreground/20 hover:bg-secondary"
              >
                <Link href="/services">View Solutions</Link>
              </Button>
            </div>
          </div>

          {/* Right Content - Image Collage */}
          <div className="flex-1 w-full max-w-[320px] sm:max-w-md mx-auto lg:mx-0 lg:max-w-xl">
            <div className="relative grid grid-cols-5 grid-rows-6 gap-3 h-[280px] sm:h-[400px] lg:h-[550px]">

              {/* Large Image - Left */}
              <div className="col-span-3 row-span-6 relative">
                {/* Reduced translate so shadow doesn't bleed off screen */}
                <div className="absolute inset-0 bg-primary/20 rounded-3xl translate-x-2 -translate-y-2 sm:translate-x-3 sm:-translate-y-3 lg:translate-x-4 lg:-translate-y-4" />
                <div className="relative h-full w-full rounded-3xl overflow-hidden bg-primary/10">
                  <Image
                    src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=800&fit=crop"
                    alt="Professional working on laptop"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Top Right Image */}
              <div className="col-span-2 row-span-3 relative">
                <div className="absolute inset-0 bg-primary/30 rounded-2xl" />
                <div className="relative h-full w-full rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop"
                    alt="Business professional"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Bottom Right Image */}
              <div className="col-span-2 row-span-3 relative">
                <div className="relative h-full w-full rounded-2xl overflow-hidden bg-card border border-border shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop"
                    alt="Team collaboration"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary/40 rounded-full" />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}