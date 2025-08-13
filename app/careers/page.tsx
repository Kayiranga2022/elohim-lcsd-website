"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, DollarSign, Users, Heart, Award, BookOpen, Globe, Upload, CheckCircle } from "lucide-react"
import Header from "@/components/management/Header"
import Footer from "@/components/management/Footer"

export default function CareersPage() {
  const [applicationForm, setApplicationForm] = useState({
    jobId: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    coverLetter: "",
    experience: "",
    education: "",
    availability: "",
  })
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error" | null; message: string }>({
    type: null,
    message: "",
  })

  const jobOpenings = [
    {
      id: "1",
      title: "Program Manager - Community Development",
      department: "Programs",
      location: "Kigali, Rwanda",
      type: "Full-time",
      salary: "$25,000 - $35,000",
      posted: "2024-01-15",
      description:
        "Lead community development programs and coordinate with local partners to implement sustainable development initiatives.",
      requirements: [
        "Bachelor's degree in Development Studies, Social Work, or related field",
        "3+ years experience in community development or NGO work",
        "Fluency in English, Kinyarwanda, and French preferred",
        "Strong project management and leadership skills",
        "Experience working with rural communities",
      ],
      responsibilities: [
        "Design and implement community development programs",
        "Manage relationships with local partners and stakeholders",
        "Monitor and evaluate program effectiveness",
        "Prepare reports and documentation for donors",
        "Lead team of field coordinators",
      ],
    },
    {
      id: "2",
      title: "Field Coordinator - Agriculture",
      department: "Agriculture",
      location: "Rural Districts",
      type: "Full-time",
      salary: "$18,000 - $25,000",
      posted: "2024-01-10",
      description:
        "Support farmers in adopting sustainable agricultural practices and coordinate training programs in rural communities.",
      requirements: [
        "Degree in Agriculture, Agronomy, or related field",
        "2+ years experience in agricultural extension services",
        "Knowledge of sustainable farming practices",
        "Ability to work in rural settings",
        "Strong communication skills in local languages",
      ],
      responsibilities: [
        "Conduct farmer training sessions",
        "Provide technical assistance to farming communities",
        "Monitor crop production and farming practices",
        "Collect data and prepare field reports",
        "Coordinate with agricultural cooperatives",
      ],
    },
    {
      id: "3",
      title: "Finance and Administration Officer",
      department: "Finance",
      location: "Kigali, Rwanda",
      type: "Full-time",
      salary: "$20,000 - $28,000",
      posted: "2024-01-08",
      description:
        "Manage financial operations, budgeting, and administrative functions to ensure organizational efficiency and compliance.",
      requirements: [
        "Bachelor's degree in Finance, Accounting, or Business Administration",
        "3+ years experience in NGO finance or similar role",
        "Knowledge of donor compliance requirements",
        "Proficiency in accounting software and Excel",
        "Strong attention to detail and analytical skills",
      ],
      responsibilities: [
        "Manage organizational budgets and financial planning",
        "Ensure compliance with donor requirements",
        "Prepare financial reports and statements",
        "Oversee procurement and administrative processes",
        "Support audit processes and maintain financial records",
      ],
    },
    {
      id: "4",
      title: "Communications and Outreach Specialist",
      department: "Communications",
      location: "Kigali, Rwanda (Hybrid)",
      type: "Full-time",
      salary: "$22,000 - $30,000",
      posted: "2024-01-05",
      description:
        "Develop and implement communication strategies to raise awareness about our programs and engage with stakeholders.",
      requirements: [
        "Bachelor's degree in Communications, Marketing, or Journalism",
        "2+ years experience in communications or marketing",
        "Strong writing and content creation skills",
        "Experience with social media and digital marketing",
        "Photography and video editing skills preferred",
      ],
      responsibilities: [
        "Develop communication strategies and materials",
        "Manage social media accounts and website content",
        "Create newsletters, reports, and promotional materials",
        "Coordinate with media and organize events",
        "Document program activities through photos and videos",
      ],
    },
  ]

  const benefits = [
    {
      icon: Heart,
      title: "Health Insurance",
      description: "Comprehensive health coverage for you and your family",
    },
    {
      icon: BookOpen,
      title: "Professional Development",
      description: "Training opportunities and conference attendance support",
    },
    {
      icon: Clock,
      title: "Flexible Schedule",
      description: "Work-life balance with flexible working arrangements",
    },
    {
      icon: Globe,
      title: "International Exposure",
      description: "Opportunities to work with international partners and donors",
    },
    {
      icon: Users,
      title: "Collaborative Environment",
      description: "Work with passionate team members dedicated to social impact",
    },
    {
      icon: Award,
      title: "Performance Bonuses",
      description: "Recognition and rewards for exceptional performance",
    },
  ]

  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch("/api/job-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(applicationForm),
      })

      if (response.ok) {
        setSubmitStatus({
          type: "success",
          message: "Thank you for your application! We will review it and contact you soon.",
        })
        setApplicationForm({
          jobId: "",
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          coverLetter: "",
          experience: "",
          education: "",
          availability: "",
        })
      } else {
        setSubmitStatus({ type: "error", message: "Failed to submit application. Please try again." })
      }
    } catch (error) {
      setSubmitStatus({ type: "error", message: "Network error. Please try again." })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-8 lg:py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">Join Our Team</h1>
          <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            Build a meaningful career while making a positive impact on communities across Rwanda and beyond.
          </p>
        </div>

        {/* Status Message */}
        {submitStatus.type && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              submitStatus.type === "success"
                ? "bg-green-50 text-green-800 border border-green-200"
                : "bg-red-50 text-red-800 border border-red-200"
            }`}
          >
            <div className="flex items-center">
              {submitStatus.type === "success" && <CheckCircle className="w-5 h-5 mr-2" />}
              {submitStatus.message}
            </div>
          </div>
        )}

        {/* Benefits Section */}
        <div className="mb-12">
          <h2 className="text-2xl lg:text-3xl font-bold text-center mb-8">Why Work With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Card key={index} className="text-center hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-green-600" />
                    </div>
                    <CardTitle className="text-lg">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm lg:text-base">{benefit.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Job Openings */}
        <div className="mb-12">
          <h2 className="text-2xl lg:text-3xl font-bold text-center mb-8">Current Openings</h2>
          <div className="space-y-6">
            {jobOpenings.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl lg:text-2xl">{job.title}</CardTitle>
                      <CardDescription className="flex flex-wrap items-center gap-4 mt-2">
                        <Badge variant="secondary">{job.department}</Badge>
                        <span className="flex items-center gap-1 text-sm">
                          <MapPin className="w-3 h-3" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1 text-sm">
                          <Clock className="w-3 h-3" />
                          {job.type}
                        </span>
                        <span className="flex items-center gap-1 text-sm">
                          <DollarSign className="w-3 h-3" />
                          {job.salary}
                        </span>
                      </CardDescription>
                    </div>
                    <Button
                      onClick={() => setApplicationForm({ ...applicationForm, jobId: job.id })}
                      className="bg-green-600 hover:bg-green-700 w-full lg:w-auto"
                    >
                      Apply Now
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{job.description}</p>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2">Requirements:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {job.requirements.map((req, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Responsibilities:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {job.responsibilities.map((resp, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Application Form */}
        {applicationForm.jobId && (
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-xl lg:text-2xl">Job Application</CardTitle>
              <CardDescription>
                Apply for: {jobOpenings.find((job) => job.id === applicationForm.jobId)?.title}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleApplicationSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={applicationForm.firstName}
                      onChange={(e) => setApplicationForm({ ...applicationForm, firstName: e.target.value })}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={applicationForm.lastName}
                      onChange={(e) => setApplicationForm({ ...applicationForm, lastName: e.target.value })}
                      required
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={applicationForm.email}
                      onChange={(e) => setApplicationForm({ ...applicationForm, email: e.target.value })}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={applicationForm.phone}
                      onChange={(e) => setApplicationForm({ ...applicationForm, phone: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="education">Education Background</Label>
                  <Textarea
                    id="education"
                    value={applicationForm.education}
                    onChange={(e) => setApplicationForm({ ...applicationForm, education: e.target.value })}
                    rows={3}
                    placeholder="Describe your educational background..."
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="experience">Relevant Experience</Label>
                  <Textarea
                    id="experience"
                    value={applicationForm.experience}
                    onChange={(e) => setApplicationForm({ ...applicationForm, experience: e.target.value })}
                    rows={4}
                    placeholder="Describe your relevant work experience..."
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="availability">Availability</Label>
                  <Select
                    value={applicationForm.availability}
                    onValueChange={(value) => setApplicationForm({ ...applicationForm, availability: value })}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="When can you start?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="immediately">Immediately</SelectItem>
                      <SelectItem value="2weeks">2 weeks notice</SelectItem>
                      <SelectItem value="1month">1 month notice</SelectItem>
                      <SelectItem value="flexible">Flexible</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="coverLetter">Cover Letter</Label>
                  <Textarea
                    id="coverLetter"
                    value={applicationForm.coverLetter}
                    onChange={(e) => setApplicationForm({ ...applicationForm, coverLetter: e.target.value })}
                    rows={5}
                    placeholder="Tell us why you're interested in this position and what you can bring to our team..."
                    className="mt-1"
                  />
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Upload your resume (PDF, DOC, or DOCX)</p>
                  <Button type="button" variant="outline" className="mt-2 bg-transparent">
                    Choose File
                  </Button>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setApplicationForm({ ...applicationForm, jobId: "" })}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700">
                    Submit Application
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Company Culture */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold mb-6">Our Culture</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-2">Innovation</h3>
              <p className="text-gray-600 text-sm lg:text-base">
                We encourage creative thinking and innovative approaches to solving community challenges.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-2">Collaboration</h3>
              <p className="text-gray-600 text-sm lg:text-base">
                We work together as a team, valuing diverse perspectives and collective problem-solving.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-2">Impact</h3>
              <p className="text-gray-600 text-sm lg:text-base">
                Every role contributes to meaningful change in the communities we serve.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
