import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Portfolio | Saricino Graphic",
  description:
    "Explore our featured projects and see how we've helped organizations achieve their digital goals.",
};

const projects = [
  {
    id: "alpha-tv",
    title: "Alpha TV",
    category: "Streaming Platform",
    description:
      "Alpha TV is a subscription-based streaming service that lets you watch sermons, movies, series, news, and live channels — anytime, anywhere.",
    image: "/images/portfolio/alpha-logo.png",
    technologies: ["React Native", "Node.js", "AWS", "Video Streaming"],
    color: "bg-primary/20",
    link: "https://www.myalphatv.com/",
  },
  {
    id: "csdon",
    title: "CS-DON",
    category: "Non-Profit Organization",
    description:
      "The Child Survival and Development Organization of Nigeria (CSDON) is a not-for-profit, non-governmental organization that serves as a rallying point for promoting the well-being of all Nigerians with a focus on African mothers with their children by supporting maternal and child healthcare initiatives across the different states in Nigeria and the different countries in Africa.",
    image: "/images/portfolio/download (2).jpeg",
    technologies: ["Next.js", "CMS Integration", "Donations System"],
    color: "bg-emerald-500/20",
    link: "https://csdon.org/",
  },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
              Our Work
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We take pride in delivering impactful digital solutions. Here are
              some of the projects we&apos;ve had the privilege to work on.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="pb-20 lg:pb-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-20 lg:space-y-32">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div
                  className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <div
                    className={`absolute inset-0 ${project.color} rounded-3xl -rotate-3 scale-105`}
                  />
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-card border border-border">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-contain p-4"
                    />
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}
                >
                  <div>
                    <span className="text-sm font-medium text-primary uppercase tracking-wider">
                      {project.category}
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-foreground mt-2">
                      {project.title}
                    </h2>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm bg-secondary text-secondary-foreground rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Button
                    asChild
                    variant="outline"
                    className="group rounded-full"
                  >
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center"
                    >
                      View Project
                      <ExternalLink className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card border-t border-border">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Have a Project in Mind?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            We&apos;d love to hear about your next project. Let&apos;s work
            together to bring your vision to life.
          </p>
          <Button asChild className="rounded-full px-8">
            <Link href="/contact" className="flex items-center gap-2">
              Start a Conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
