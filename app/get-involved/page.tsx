'use client'

import React, { useState, useEffect } from "react"
// Note: We are simulating useSearchParams since Next.js is not available in this environment.
// For a real Next.js app, you would use 'next/navigation'.
// import { useSearchParams } from "next/navigation"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Users, Heart, Handshake, Clock, MapPin, CheckCircle, Building, Globe, Award, DollarSign } from 'lucide-react';

// Mock components to replace the ones from the user's provided code
const Header = () => (
  <header className="bg-white shadow-sm">
    <div className="container mx-auto p-4 flex items-center justify-between">
      <h1 className="text-xl font-bold text-gray-900">ELOHIM-LCSD</h1>
      <nav>
        <ul className="flex space-x-4">
          <li><a href="/" className="text-gray-600 hover:text-green-600">Home</a></li>
          <li><a href="/about" className="text-gray-600 hover:text-green-600">About Us</a></li>
          <li><a href="/get-involved" className="text-green-600 font-semibold">Get Involved</a></li>
        </ul>
      </nav>
    </div>
  </header>
);

const Footer = () => (
  <footer className="bg-gray-800 text-white py-8">
    <div className="container mx-auto text-center">
      <p>&copy; {new Date().getFullYear()} ELOHIM-LCSD. All rights reserved.</p>
    </div>
  </footer>
);

// We are defining a mock `useSearchParams` hook to make the code runnable in this environment.
// In a real app, this would be imported from "next/navigation".
const useSearchParams = () => {
  const [params, setParams] = useState(new URLSearchParams());
  useEffect(() => {
    // In a real app, this would be more dynamic. Here, we're just parsing the initial URL.
    const search = window.location.search;
    setParams(new URLSearchParams(search));
  }, []);
  return {
    get: (key: string) => params.get(key)
  };
};

// Define the Project type to match the expected API response
interface Project {
  id: string | number;
  title: string;
}

export default function GetInvolvedPage() {
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState("volunteer")
  const [volunteerForm, setVolunteerForm] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    availability: "",
    experience: "",
    motivation: "",
  })
  const [partnerForm, setPartnerForm] = useState({
    organizationName: "",
    contactName: "",
    email: "",
    phone: "",
    organizationType: "",
    partnershipType: "",
    description: "",
    website: "",
  })

  const [donationForm, setDonationForm] = useState({
    donorName: "",
    donorEmail: "",
    donorPhone: "",
    amount: "50",
    frequency: "one-time",
    projectId: "", // Updated to an empty string to represent no selection
  });

  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error" | null; message: string }>({
    type: null,
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // State to hold the fetched projects
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(true);

  // useEffect hook to fetch projects from the API
  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch("http://localhost:8080/elohim-lcsd-website/api/projects");
        if (!response.ok) {
          throw new Error("Failed to fetch projects");
        }
        const data: Project[] = await response.json();
        // Add a "General Fund" option to the fetched projects
        const projectsWithGeneralFund = [...data, { id: "general", title: "General Fund" }];
        setProjects(projectsWithGeneralFund);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setProjectsLoading(false);
      }
    }
    fetchProjects();
  }, []);

  useEffect(() => {
    setTimeout(() => {
      const tab = searchParams.get("tab")
      if (tab && ["volunteer", "partner", "donate"].includes(tab)) {
        setActiveTab(tab)
      }
    }, 100);
  }, [searchParams])

  const volunteerOpportunities = [
    {
      title: "Community Health Educator",
      location: "Kigali, Rwanda",
      timeCommitment: "10-15 hours/week",
      skills: ["Health Education", "Community Outreach", "Local Languages"],
      description: "Help educate communities about health and wellness practices.",
    },
    {
      title: "Agricultural Training Assistant",
      location: "Rural Districts",
      timeCommitment: "20+ hours/week",
      skills: ["Agriculture", "Training", "Field Work"],
      description: "Support farmers with modern agricultural techniques and sustainable practices.",
    },
    {
      title: "Youth Mentorship Coordinator",
      location: "Various Locations",
      timeCommitment: "5-10 hours/week",
      skills: ["Youth Development", "Mentoring", "Program Management"],
      description: "Guide and mentor young people in leadership and life skills development.",
    },
    {
      title: "Environmental Conservation Volunteer",
      location: "National Parks & Communities",
      timeCommitment: "Flexible",
      skills: ["Environmental Science", "Conservation", "Community Engagement"],
      description: "Participate in environmental conservation and awareness programs.",
    },
  ]

  const partnershipTypes = [
    {
      type: "Corporate Partnership",
      icon: Building,
      description: "Partner with us through CSR initiatives, employee volunteering, and funding support.",
      benefits: ["Brand visibility", "Employee engagement", "Social impact reporting", "Tax benefits"],
    },
    {
      type: "Foundation Partnership",
      icon: Award,
      description: "Collaborate on grant-funded projects and long-term development initiatives.",
      benefits: ["Joint project implementation", "Shared expertise", "Impact measurement", "Network expansion"],
    },
    {
      type: "International Partnership",
      icon: Globe,
      description: "Work with international organizations on cross-border development programs.",
      benefits: ["Global network access", "Knowledge exchange", "Resource sharing", "Cultural exchange"],
    },
  ]

  const handleVolunteerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const apiUrl = "http://localhost:8080/elohim-lcsd-website/api/volunteers";
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(volunteerForm),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      console.log("Volunteer form submitted successfully.");
      setSubmitStatus({
        type: "success",
        message: "Thank you for your volunteer application! We will contact you soon.",
      });
      setVolunteerForm({
        name: "",
        email: "",
        phone: "",
        skills: "",
        availability: "",
        experience: "",
        motivation: "",
      });
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitStatus({ type: "error", message: "There was an error submitting your application. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePartnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      setSubmitStatus({
        type: "success",
        message: "Thank you for your partnership inquiry! We will be in touch soon.",
      })
      setPartnerForm({
        organizationName: "",
        contactName: "",
        email: "",
        phone: "",
        organizationType: "",
        partnershipType: "",
        description: "",
        website: "",
      })
    } catch (error) {
      setSubmitStatus({ type: "error", message: "Network error. Please try again." })
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleDonationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const apiUrl = "http://localhost:8080/elohim-lcsd-website/api/donations";
      
      const selectedProject = projects.find(p => p.id.toString() === donationForm.projectId);
      
      const donationData = {
        donor_name: donationForm.donorName || null,
        donor_email: donationForm.donorEmail,
        donor_phone: donationForm.donorPhone || null,
        amount: donationForm.amount,
        currency: "USD",
        donation_type: donationForm.frequency,
        stripe_payment_id: "mock_stripe_id_" + Math.random().toString(36).substr(2, 9),
        project_id: donationForm.projectId !== "general" ? donationForm.projectId : null,
        project_title: selectedProject?.title || null,
        status: "pending",
      };

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(donationData),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      console.log("Donation form submitted successfully.", donationData);
      setSubmitStatus({
        type: "success",
        message: "Thank you for your generous donation! Your contribution will make a real difference.",
      });
      setDonationForm({
        donorName: "",
        donorEmail: "",
        donorPhone: "",
        amount: "50",
        frequency: "one-time",
        projectId: "",
      });
    } catch (error) {
      console.error("Donation submission error:", error);
      setSubmitStatus({ type: "error", message: "There was an error processing your donation. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header />

      <main className="container mx-auto px-4 py-8 lg:py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">Get Involved with ELOHIM-LCSD</h1>
          <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            Join us in building sustainable communities and creating lasting positive change in Rwanda and beyond.
          </p>
        </div>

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

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:grid-cols-3 mx-auto">
            <TabsTrigger value="volunteer" className="flex items-center gap-2 text-sm lg:text-base">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Volunteer</span>
            </TabsTrigger>
            <TabsTrigger value="partner" className="flex items-center gap-2 text-sm lg:text-base">
              <Handshake className="w-4 h-4" />
              <span className="hidden sm:inline">Partner</span>
            </TabsTrigger>
            <TabsTrigger value="donate" className="flex items-center gap-2 text-sm lg:text-base">
              <Heart className="w-4 h-4" />
              <span className="hidden sm:inline">Donate</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="volunteer" className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold mb-6">Volunteer Opportunities</h2>
                <div className="space-y-4">
                  {volunteerOpportunities.map((opportunity, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">{opportunity.title}</CardTitle>
                        <CardDescription className="flex flex-wrap items-center gap-4 text-sm">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {opportunity.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {opportunity.timeCommitment}
                          </span>
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 mb-3 text-sm lg:text-base">{opportunity.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {opportunity.skills.map((skill, skillIndex) => (
                            <Badge key={skillIndex} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl lg:text-2xl">Apply to Volunteer</CardTitle>
                    <CardDescription>Fill out this form to join our volunteer community</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleVolunteerSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            value={volunteerForm.name}
                            onChange={(e) => setVolunteerForm({ ...volunteerForm, name: e.target.value })}
                            required
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={volunteerForm.email}
                            onChange={(e) => setVolunteerForm({ ...volunteerForm, email: e.target.value })}
                            required
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={volunteerForm.phone}
                          onChange={(e) => setVolunteerForm({ ...volunteerForm, phone: e.target.value })}
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="skills">Skills & Expertise</Label>
                        <Input
                          id="skills"
                          value={volunteerForm.skills}
                          onChange={(e) => setVolunteerForm({ ...volunteerForm, skills: e.target.value })}
                          placeholder="e.g., Teaching, Healthcare, Agriculture, IT"
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="availability">Availability</Label>
                        <Select
                          value={volunteerForm.availability}
                          onValueChange={(value) => setVolunteerForm({ ...volunteerForm, availability: value })}
                        >
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select your availability" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="weekends">Weekends only</SelectItem>
                            <SelectItem value="evenings">Evenings (weekdays)</SelectItem>
                            <SelectItem value="flexible">Flexible schedule</SelectItem>
                            <SelectItem value="full-time">Full-time availability</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="experience">Previous Volunteer Experience</Label>
                        <Textarea
                          id="experience"
                          value={volunteerForm.experience}
                          onChange={(e) => setVolunteerForm({ ...volunteerForm, experience: e.target.value })}
                          rows={3}
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="motivation">Why do you want to volunteer with us?</Label>
                        <Textarea
                          id="motivation"
                          value={volunteerForm.motivation}
                          onChange={(e) => setVolunteerForm({ ...volunteerForm, motivation: e.target.value })}
                          rows={3}
                          className="mt-1"
                        />
                      </div>

                      <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" disabled={isSubmitting}>
                        {isSubmitting ? "Submitting..." : "Submit Application"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="partner" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl lg:text-3xl font-bold mb-4">Partner With Us</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Join forces with ELOHIM-LCSD to create sustainable impact and drive positive change in communities.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {partnershipTypes.map((partnership, index) => {
                const Icon = partnership.icon
                return (
                  <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-green-600" />
                      </div>
                      <CardTitle className="text-lg">{partnership.type}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4 text-sm lg:text-base">{partnership.description}</p>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Benefits:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {partnership.benefits.map((benefit, benefitIndex) => (
                            <li key={benefitIndex} className="flex items-center gap-2">
                              <CheckCircle className="w-3 h-3 text-green-600 flex-shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="text-xl lg:text-2xl">Partnership Inquiry</CardTitle>
                <CardDescription>Tell us about your organization and how we can work together</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePartnerSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="organizationName">Organization Name *</Label>
                      <Input
                        id="organizationName"
                        value={partnerForm.organizationName}
                        onChange={(e) => setPartnerForm({ ...partnerForm, organizationName: e.target.value })}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="contactName">Contact Person *</Label>
                      <Input
                        id="contactName"
                        value={partnerForm.contactName}
                        onChange={(e) => setPartnerForm({ ...partnerForm, contactName: e.target.value })}
                        required
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="partnerEmail">Email *</Label>
                      <Input
                        id="partnerEmail"
                        type="email"
                        value={partnerForm.email}
                        onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="partnerPhone">Phone</Label>
                      <Input
                        id="partnerPhone"
                        value={partnerForm.phone}
                        onChange={(e) => setPartnerForm({ ...partnerForm, phone: e.target.value })}
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      type="url"
                      value={partnerForm.website}
                      onChange={(e) => setPartnerForm({ ...partnerForm, website: e.target.value })}
                      placeholder="https://your-organization.com"
                      className="mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="organizationType">Organization Type</Label>
                      <Select
                        value={partnerForm.organizationType}
                        onValueChange={(value) => setPartnerForm({ ...partnerForm, organizationType: value })}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="corporation">Corporation</SelectItem>
                          <SelectItem value="foundation">Foundation</SelectItem>
                          <SelectItem value="ngo">NGO/Non-profit</SelectItem>
                          <SelectItem value="government">Government Agency</SelectItem>
                          <SelectItem value="international">International Organization</SelectItem>
                          <SelectItem value="academic">Academic Institution</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="partnershipType">Partnership Interest</Label>
                      <Select
                        value={partnerForm.partnershipType}
                        onValueChange={(value) => setPartnerForm({ ...partnerForm, partnershipType: value })}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select partnership type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="funding">Funding Partnership</SelectItem>
                          <SelectItem value="implementation">Project Implementation</SelectItem>
                          <SelectItem value="technical">Technical Assistance</SelectItem>
                          <SelectItem value="advocacy">Advocacy & Awareness</SelectItem>
                          <SelectItem value="research">Research Collaboration</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="partnerDescription">Partnership Description</Label>
                    <Textarea
                      id="partnerDescription"
                      value={partnerForm.description}
                      onChange={(e) => setPartnerForm({ ...partnerForm, description: e.target.value })}
                      rows={4}
                      placeholder="Tell us about your organization and how you'd like to partner with us..."
                      className="mt-1"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit Partnership Inquiry"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="donate" className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl lg:text-3xl font-bold mb-4">Make a Donation</h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Your generous donation helps us continue our mission of sustainable community development.
              </p>
            </div>
            
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="text-xl lg:text-2xl">Donation Details</CardTitle>
                <CardDescription>Securely make a contribution to support our work.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleDonationSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="amount" className="flex items-center gap-1 mb-2">
                      <DollarSign className="w-4 h-4 text-gray-500" />
                      Donation Amount *
                    </Label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {["25", "50", "100", "250"].map((amount) => (
                        <Button
                          key={amount}
                          type="button"
                          variant={donationForm.amount === amount ? "default" : "outline"}
                          onClick={() => setDonationForm({ ...donationForm, amount: amount })}
                        >
                          ${amount}
                        </Button>
                      ))}
                    </div>
                    <Input
                      id="amount"
                      type="number"
                      value={donationForm.amount}
                      onChange={(e) => setDonationForm({ ...donationForm, amount: e.target.value })}
                      placeholder="Enter a custom amount"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="frequency" className="mb-1">Donation Frequency</Label>
                    <Select
                      value={donationForm.frequency}
                      onValueChange={(value) => setDonationForm({ ...donationForm, frequency: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="one-time">One-Time Donation</SelectItem>
                        <SelectItem value="monthly">Monthly Donation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="project-select" className="mb-1">Select a Project (Optional)</Label>
                    <Select
                      value={donationForm.projectId}
                      onValueChange={(value) => setDonationForm({ ...donationForm, projectId: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a project" />
                      </SelectTrigger>
                      <SelectContent>
                        {projectsLoading ? (
                          <div className="px-4 py-2 text-gray-500">Loading projects...</div>
                        ) : (
                          <>
                            {projects.map(project => (
                              <SelectItem key={project.id} value={project.id.toString()}>
                                {project.title}
                              </SelectItem>
                            ))}
                          </>
                        )}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="donorName">Full Name</Label>
                      <Input
                        id="donorName"
                        value={donationForm.donorName}
                        onChange={(e) => setDonationForm({ ...donationForm, donorName: e.target.value })}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="donorEmail">Email Address *</Label>
                      <Input
                        id="donorEmail"
                        type="email"
                        value={donationForm.donorEmail}
                        onChange={(e) => setDonationForm({ ...donationForm, donorEmail: e.target.value })}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="donorPhone">Phone Number</Label>
                      <Input
                        id="donorPhone"
                        value={donationForm.donorPhone}
                        onChange={(e) => setDonationForm({ ...donationForm, donorPhone: e.target.value })}
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" disabled={isSubmitting}>
                    {isSubmitting ? "Processing..." : "Donate Now"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
}