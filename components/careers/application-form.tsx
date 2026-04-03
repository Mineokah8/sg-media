"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { CheckCircle2, Loader2 } from "lucide-react"

interface ApplicationFormProps {
  jobTitle: string
}

export function ApplicationForm({ jobTitle }: ApplicationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFileName(file.name)
    }
  }

  if (isSubmitted) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="h-8 w-8 text-primary" />
        </div>
        <h4 className="text-lg font-semibold mb-2">Application Submitted!</h4>
        <p className="text-muted-foreground text-sm">
          Thank you for applying for the {jobTitle} position. We&apos;ll review your application and get back to you soon.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Full Name *</Label>
        <Input
          id="name"
          name="name"
          required
          placeholder="John Doe"
          className="bg-background"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address *</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          placeholder="john@example.com"
          className="bg-background"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          className="bg-background"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="linkedin">LinkedIn Profile</Label>
        <Input
          id="linkedin"
          name="linkedin"
          type="url"
          placeholder="https://linkedin.com/in/..."
          className="bg-background"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="resume">Resume *</Label>
        <div className="relative">
          <Input
            id="resume"
            name="resume"
            type="file"
            required
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="bg-background file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-sm file:bg-secondary file:text-foreground hover:file:bg-secondary/80"
          />
        </div>
        {fileName && (
          <p className="text-xs text-muted-foreground">Selected: {fileName}</p>
        )}
        <p className="text-xs text-muted-foreground">PDF, DOC, or DOCX (Max 5MB)</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="cover-letter">Cover Letter</Label>
        <Textarea
          id="cover-letter"
          name="coverLetter"
          placeholder="Tell us why you're interested in this role..."
          rows={4}
          className="bg-background resize-none"
        />
      </div>

      <Button 
        type="submit" 
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit Application"
        )}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        By submitting this application, you agree to our{" "}
        <a href="/privacy" className="text-primary hover:underline">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  )
}
