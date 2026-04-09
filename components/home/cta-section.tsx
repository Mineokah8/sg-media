import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, MessageCircle } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-card/50 overflow-hidden w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-4xl mx-auto text-center">

          {/* Background Decoration — clamped so it never exceeds viewport */}
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[min(90vw,600px)] h-[min(90vw,600px)] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-5 sm:mb-6 text-balance">
              Ready to Transform Your Business?
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
              Let&apos;s discuss how our IT solutions can help you achieve your goals.
              Schedule a free consultation with our experts today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 h-12 sm:h-14 px-8 text-base"
              >
                <Link href="/contact">
                  Request a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto h-12 sm:h-14 px-8 text-base border-border hover:bg-secondary"
              >
                <Link href="/contact">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Schedule a Call
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-10 sm:mt-12 flex flex-wrap justify-center gap-5 sm:gap-8 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0" />
                Free Consultation
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0" />
                No Commitment Required
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0" />
                24-Hour Response
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}