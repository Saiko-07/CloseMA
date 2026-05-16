"use client"

import { useState } from "react"
import { MagneticButton } from "./magnetic-button"

interface FormData {
  fullName: string
  email: string
  university: string
  interestedRole: string
  whereHeardAbout: string
  whyJoin: string
}

export function ApplicationForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    university: "",
    interestedRole: "",
    whereHeardAbout: "",
    whyJoin: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const roles = [
    "Digital Marketing",
    "Script Writing",
    "Blogging",
    "Video Editing",
    "2D & 3D Rendering",
    "Photo & Videography",
  ]

  const whereHeardOptions = [
    "Instagram",
    "LinkedIn",
    "From a friend",
    "University notice board",
    "Online community",
    "Other",
  ]

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")
    setErrorMessage("")

    try {
      // Replace this URL with your deployed Google Apps Script Web App URL
      const GOOGLE_SHEETS_URL = "https://script.google.com/macros/s/AKfycbxl18Jr1w_0US6Aknra-T7v-wlzLwWUAzK3wwloS1BgXdh5rMtlIiu83uknoK4BVlQq2g/exec"

      // We use a simple fetch with text/plain to avoid CORS preflight issues with Google Apps Script
      // The script will parse the JSON from the body
      await fetch(GOOGLE_SHEETS_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain",
        },
        body: JSON.stringify(formData),
      })

      // Since we use no-cors, we can't see the response body or status.
      // We assume success if the fetch doesn't throw.
      setSubmitStatus("success")
      setFormData({
        fullName: "",
        email: "",
        university: "",
        interestedRole: "",
        whereHeardAbout: "",
        whyJoin: "",
      })

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus("idle")
      }, 5000)
    } catch (error) {
      setSubmitStatus("error")
      setErrorMessage("Something went wrong. Please try again or email us directly at closema.info@gmail.com")
      console.error("[ApplicationForm] Submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 md:gap-y-10">
      {/* Full Name */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <label htmlFor="fullName" className="mb-4 block font-mono text-xs font-light uppercase tracking-wider text-foreground/70">
          Full Name
        </label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Your full name"
          required
          className="w-full border-b border-foreground/10 bg-transparent px-0 py-3 font-sans text-base text-foreground placeholder-foreground/30 outline-none transition-all duration-300 focus:border-foreground/40 md:text-lg"
        />
      </div>

      {/* Email */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
        <label htmlFor="email" className="mb-4 block font-mono text-xs font-light uppercase tracking-wider text-foreground/70">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
          required
          className="w-full border-b border-foreground/10 bg-transparent px-0 py-3 font-sans text-base text-foreground placeholder-foreground/30 outline-none transition-all duration-300 focus:border-foreground/40 md:text-lg"
        />
      </div>

      {/* University */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
        <label htmlFor="university" className="mb-4 block font-mono text-xs font-light uppercase tracking-wider text-foreground/70">
          University / College
        </label>
        <input
          type="text"
          id="university"
          name="university"
          value={formData.university}
          onChange={handleChange}
          placeholder="Your university name"
          required
          className="w-full border-b border-foreground/10 bg-transparent px-0 py-3 font-sans text-base text-foreground placeholder-foreground/30 outline-none transition-all duration-300 focus:border-foreground/40 md:text-lg"
        />
      </div>

      {/* Interested Role */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
        <label htmlFor="interestedRole" className="mb-4 block font-mono text-xs font-light uppercase tracking-wider text-foreground/70">
          Which role interests you?
        </label>
        <select
          id="interestedRole"
          name="interestedRole"
          value={formData.interestedRole}
          onChange={handleChange}
          required
          className="w-full border-b border-foreground/10 bg-transparent px-0 py-3 font-sans text-base text-foreground outline-none transition-all duration-300 focus:border-foreground/40 md:text-lg [&>option]:bg-black [&>option]:text-white"
        >
          <option value="" className="bg-background text-foreground">
            Select a role
          </option>
          {roles.map((role) => (
            <option key={role} value={role} className="bg-background text-foreground">
              {role}
            </option>
          ))}
        </select>
      </div>

      {/* Where Did You Hear About Us */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-250">
        <label htmlFor="whereHeardAbout" className="mb-4 block font-mono text-xs font-light uppercase tracking-wider text-foreground/70">
          Where did you hear about us?
        </label>
        <select
          id="whereHeardAbout"
          name="whereHeardAbout"
          value={formData.whereHeardAbout}
          onChange={handleChange}
          required
          className="w-full border-b border-foreground/10 bg-transparent px-0 py-3 font-sans text-base text-foreground outline-none transition-all duration-300 focus:border-foreground/40 md:text-lg [&>option]:bg-black [&>option]:text-white"
        >
          <option value="" className="bg-background text-foreground">
            Select an option
          </option>
          {whereHeardOptions.map((option) => (
            <option key={option} value={option} className="bg-background text-foreground">
              {option}
            </option>
          ))}
        </select>
      </div>

      {/* Why Join */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 md:col-span-2">
        <label htmlFor="whyJoin" className="mb-4 block font-mono text-xs font-light uppercase tracking-wider text-foreground/70">
          Why do you want to join Close MA?
        </label>
        <textarea
          id="whyJoin"
          name="whyJoin"
          value={formData.whyJoin}
          onChange={handleChange}
          placeholder="Tell us what excites you about this opportunity..."
          rows={3}
          required
          className="w-full border-b border-foreground/10 bg-transparent px-0 py-3 font-sans text-base text-foreground placeholder-foreground/30 outline-none transition-all duration-300 focus:border-foreground/40 resize-none md:text-lg"
        />
      </div>

      {/* Status Messages */}
      {submitStatus === "success" && (
        <div className="animate-in fade-in slide-in-from-bottom-4 space-y-4 rounded-lg border border-green-500/30 bg-green-500/10 p-6 md:p-8 md:col-span-2">
          <p className="font-mono text-sm text-green-600 md:text-base">
            ✓ Application received!
          </p>
          <p className="font-sans text-sm leading-relaxed text-green-600/80 md:text-base">
            We&apos;ve got your application and we&apos;re excited to review it. We&apos;ll be in touch within 3-5 business days.
          </p>
        </div>
      )}

      {submitStatus === "error" && (
        <div className="animate-in fade-in slide-in-from-bottom-4 space-y-4 rounded-lg border border-red-500/30 bg-red-500/10 p-6 md:p-8 md:col-span-2">
          <p className="font-mono text-sm text-red-600 md:text-base">
            ✗ Something went wrong
          </p>
          <p className="font-sans text-sm leading-relaxed text-red-600/80 md:text-base">
            {errorMessage}
          </p>
        </div>
      )}

      {/* Submit Button */}
      <div className="flex flex-col items-start gap-6 pt-2 sm:flex-row sm:items-center sm:justify-between md:col-span-2">
        <p className="font-mono text-xs text-foreground/50 md:text-sm">
          Your information is safe with us.
        </p>
        <MagneticButton
          variant="primary"
          type="submit"
          disabled={isSubmitting}
          aria-label={isSubmitting ? "Submitting application" : "Submit application"}
        >
          {isSubmitting ? "Submitting..." : "Submit Application"}
        </MagneticButton>
      </div>
    </form>
  )
}
