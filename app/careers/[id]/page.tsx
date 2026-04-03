import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, MapPin, Clock, Briefcase, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ApplicationForm } from "@/components/careers/application-form"

const jobsData: Record<string, {
  title: string
  department: string
  location: string
  type: string
  salary: string
  description: string
  responsibilities: string[]
  requirements: string[]
  benefits: string[]
}> = {
  "senior-frontend": {
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "Remote / San Francisco",
    type: "Full-time",
    salary: "$130,000 - $180,000",
    description: "We're looking for an experienced frontend developer to lead our web application development. You'll work closely with our design and backend teams to create exceptional user experiences.",
    responsibilities: [
      "Lead frontend development for client projects",
      "Mentor junior developers and conduct code reviews",
      "Architect scalable, maintainable frontend solutions",
      "Collaborate with designers to implement pixel-perfect UIs",
      "Optimize applications for maximum speed and scalability",
      "Stay current with emerging technologies and best practices",
    ],
    requirements: [
      "5+ years of experience in frontend development",
      "Expert knowledge of React, TypeScript, and modern CSS",
      "Experience with Next.js and server-side rendering",
      "Strong understanding of web performance optimization",
      "Excellent communication and collaboration skills",
      "Experience leading technical projects",
    ],
    benefits: [
      "Competitive salary and equity package",
      "Comprehensive health, dental, and vision insurance",
      "Unlimited PTO policy",
      "Remote-first work environment",
      "$2,000 annual learning and development budget",
      "Home office setup allowance",
    ],
  },
  "backend-engineer": {
    title: "Backend Engineer",
    department: "Engineering",
    location: "Remote / New York",
    type: "Full-time",
    salary: "$120,000 - $160,000",
    description: "Join our backend team to build scalable APIs and microservices that power our clients' applications. You'll work with cutting-edge technologies in a collaborative environment.",
    responsibilities: [
      "Design and implement RESTful and GraphQL APIs",
      "Build and maintain microservices architecture",
      "Optimize database queries and data models",
      "Implement security best practices",
      "Write comprehensive tests and documentation",
      "Participate in on-call rotation for production systems",
    ],
    requirements: [
      "3+ years of backend development experience",
      "Proficiency in Node.js, Python, or Go",
      "Experience with PostgreSQL, MongoDB, or similar databases",
      "Understanding of cloud services (AWS, GCP, or Azure)",
      "Familiarity with containerization (Docker, Kubernetes)",
      "Strong problem-solving abilities",
    ],
    benefits: [
      "Competitive salary and equity package",
      "Comprehensive health, dental, and vision insurance",
      "Unlimited PTO policy",
      "Remote-first work environment",
      "$2,000 annual learning and development budget",
      "Home office setup allowance",
    ],
  },
  "ux-designer": {
    title: "UX/UI Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    salary: "$100,000 - $140,000",
    description: "Create beautiful, intuitive interfaces for our clients' digital products. You'll work across the entire design process from research to implementation.",
    responsibilities: [
      "Conduct user research and create personas",
      "Design wireframes, prototypes, and high-fidelity mockups",
      "Create and maintain design systems",
      "Collaborate with developers during implementation",
      "Conduct usability testing and iterate on designs",
      "Present design concepts to clients",
    ],
    requirements: [
      "3+ years of UX/UI design experience",
      "Proficiency in Figma and design systems",
      "Strong portfolio demonstrating UX process",
      "Understanding of accessibility standards",
      "Basic knowledge of HTML/CSS",
      "Excellent presentation skills",
    ],
    benefits: [
      "Competitive salary and equity package",
      "Comprehensive health, dental, and vision insurance",
      "Unlimited PTO policy",
      "Remote-first work environment",
      "$2,000 annual learning and development budget",
      "Home office setup allowance",
    ],
  },
  "project-manager": {
    title: "Technical Project Manager",
    department: "Operations",
    location: "San Francisco",
    type: "Full-time",
    salary: "$110,000 - $150,000",
    description: "Lead cross-functional teams to deliver complex technology projects on time and within budget. You'll be the bridge between our clients and development teams.",
    responsibilities: [
      "Manage project timelines, budgets, and resources",
      "Facilitate communication between teams and stakeholders",
      "Identify and mitigate project risks",
      "Create and maintain project documentation",
      "Conduct sprint planning and retrospectives",
      "Ensure client satisfaction and project quality",
    ],
    requirements: [
      "5+ years of technical project management experience",
      "PMP or Scrum certification preferred",
      "Experience with Agile methodologies",
      "Strong understanding of software development lifecycle",
      "Excellent communication and leadership skills",
      "Experience with project management tools (Jira, Asana)",
    ],
    benefits: [
      "Competitive salary and equity package",
      "Comprehensive health, dental, and vision insurance",
      "Unlimited PTO policy",
      "Hybrid work arrangement",
      "$2,000 annual learning and development budget",
      "Home office setup allowance",
    ],
  },
  "devops-engineer": {
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    salary: "$125,000 - $165,000",
    description: "Build and maintain our cloud infrastructure and CI/CD pipelines. You'll ensure our systems are reliable, scalable, and secure.",
    responsibilities: [
      "Design and implement CI/CD pipelines",
      "Manage cloud infrastructure (AWS/GCP)",
      "Implement Infrastructure as Code (Terraform)",
      "Monitor system performance and reliability",
      "Automate operational processes",
      "Maintain security and compliance standards",
    ],
    requirements: [
      "4+ years of DevOps or SRE experience",
      "Expert knowledge of AWS or GCP",
      "Proficiency with Terraform, Docker, and Kubernetes",
      "Experience with monitoring tools (Datadog, Prometheus)",
      "Strong scripting skills (Python, Bash)",
      "Understanding of security best practices",
    ],
    benefits: [
      "Competitive salary and equity package",
      "Comprehensive health, dental, and vision insurance",
      "Unlimited PTO policy",
      "Remote-first work environment",
      "$2,000 annual learning and development budget",
      "Home office setup allowance",
    ],
  },
  "intern-developer": {
    title: "Software Development Intern",
    department: "Engineering",
    location: "San Francisco / Remote",
    type: "Internship",
    salary: "$25 - $35/hour",
    description: "Gain hands-on experience working alongside our senior developers. This is a paid internship with potential for full-time conversion.",
    responsibilities: [
      "Work on real client projects under mentorship",
      "Learn modern development practices and tools",
      "Participate in code reviews and team meetings",
      "Contribute to internal tools and documentation",
      "Present learnings and projects to the team",
      "Shadow senior developers on complex tasks",
    ],
    requirements: [
      "Currently pursuing a degree in Computer Science or related field",
      "Basic knowledge of JavaScript, Python, or similar",
      "Understanding of web development fundamentals",
      "Eagerness to learn and grow",
      "Strong communication skills",
      "Availability for 3-6 month commitment",
    ],
    benefits: [
      "Competitive hourly rate",
      "Mentorship from senior developers",
      "Real project experience",
      "Networking opportunities",
      "Potential for full-time offer",
      "Flexible schedule during school",
    ],
  },
}

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const job = jobsData[id]
  
  if (!job) {
    return {
      title: "Job Not Found | Saricino Graphic",
    }
  }
  
  return {
    title: `${job.title} | Careers | Saricino Graphic`,
    description: job.description,
  }
}

export async function generateStaticParams() {
  return Object.keys(jobsData).map((id) => ({ id }))
}

export default async function JobDetailPage({ params }: PageProps) {
  const { id } = await params
  const job = jobsData[id]
  
  if (!job) {
    notFound()
  }

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-card/50">
        <div className="container mx-auto px-4">
          <Link 
            href="/careers"
            className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Careers
          </Link>
          
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{job.title}</h1>
            <div className="flex flex-wrap gap-4 text-muted-foreground mb-6">
              <span className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4" />
                {job.department}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {job.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {job.type}
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase className="h-4 w-4" />
                {job.salary}
              </span>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {job.description}
            </p>
          </div>
        </div>
      </section>

      {/* Job Details */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Responsibilities */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Responsibilities</h2>
                <ul className="space-y-3">
                  {job.responsibilities.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Requirements */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Requirements</h2>
                <ul className="space-y-3">
                  {job.requirements.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Benefits</h2>
                <ul className="space-y-3">
                  {job.benefits.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar - Application Form */}
            <div>
              <Card className="bg-card border-border sticky top-24">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-6">Apply for this Position</h3>
                  <ApplicationForm jobTitle={job.title} />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
