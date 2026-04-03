import type { Metadata } from "next"
import { Mail, Phone, MapPin, Clock, MessageSquare, Headphones, FileText } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { ContactForm } from "@/components/contact/contact-form"

export const metadata: Metadata = {
  title: "Contact Us | Saricino Graphic",
  description: "Get in touch with Saricino Graphic. We'd love to hear about your project and discuss how we can help.",
}

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Our team will respond within 24 hours",
    value: "info@saricinographic.com",
    href: "mailto:info@saricinographic.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Mon-Fri from 9am to 6pm PST",
    value: "+234 (0) 801 555-1234",
    href: "tel:+14155551234",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    description: "Come say hello at our office",
    value: "123 Tech Avenue, Suite 400 Lagos, NG 94105",
    href: "https://maps.google.com",
  },
]

const services = [
  { icon: MessageSquare, title: "General Inquiry", description: "Questions about our services" },
  { icon: FileText, title: "Request a Quote", description: "Get pricing for your project" },
  { icon: Headphones, title: "Technical Support", description: "Help with existing projects" },
]

const faqs = [
  {
    question: "What is your typical project timeline?",
    answer: "Project timelines vary based on scope and complexity. A simple website might take 4-6 weeks, while a complex application could take 3-6 months. We'll provide a detailed timeline during our initial consultation.",
  },
  {
    question: "Do you offer ongoing maintenance and support?",
    answer: "Yes, we offer comprehensive maintenance and support packages. These include regular updates, security monitoring, performance optimization, and priority support for any issues.",
  },
  {
    question: "What technologies do you specialize in?",
    answer: "We specialize in modern web technologies including React, Next.js, Node.js, Python, and cloud platforms like AWS and GCP. We also have expertise in mobile development using React Native and Flutter.",
  },
  {
    question: "How do you handle project communication?",
    answer: "We use a combination of regular video calls, a shared project management platform (typically Slack and Jira), and detailed weekly progress reports to keep you informed throughout the project.",
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">Contact Us</span>
            <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-balance">
              Let&apos;s Start a Conversation
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Have a project in mind? We&apos;d love to hear about it. Get in touch with us and 
              let&apos;s discuss how we can bring your ideas to life.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <Card className="bg-card border-border">
                <CardContent className="p-8 md:p-10">
                  <h2 className="text-2xl font-bold mb-2">Send Us a Message</h2>
                  <p className="text-muted-foreground mb-8">
                    Fill out the form below and we&apos;ll get back to you as soon as possible.
                  </p>
                  <ContactForm />
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Cards */}
              {contactInfo.map((item) => (
                <Card key={item.title} className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                        <a 
                          href={item.href}
                          className="text-primary hover:text-primary/80 transition-colors text-sm whitespace-pre-line"
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Business Hours */}
              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-3">Business Hours</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Monday - Friday</span>
                          <span className="text-foreground">9:00 AM - 6:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Saturday</span>
                          <span className="text-foreground">10:00 AM - 4:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Sunday</span>
                          <span className="text-foreground">Closed</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How Can We Help */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">How Can We Help?</span>
            <h2 className="text-3xl font-bold mt-4">Choose Your Inquiry Type</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {services.map((service) => (
              <div 
                key={service.title}
                className="text-center p-8 rounded-2xl bg-background border border-border hover:border-primary/30 transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">FAQ</span>
            <h2 className="text-3xl font-bold mt-4">Frequently Asked Questions</h2>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <Card key={faq.question} className="bg-card border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-3">{faq.question}</h3>
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 bg-secondary/50 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="h-12 w-12 text-primary/20 mx-auto mb-4" />
            <p className="text-muted-foreground">Map integration available</p>
            <p className="text-sm text-muted-foreground">123 Tech Avenue, Suite 400, Lagos, NG 94105</p>
          </div>
        </div>
      </section>
    </>
  )
}
