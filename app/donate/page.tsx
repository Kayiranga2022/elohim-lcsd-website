"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Heart, Shield, Award, Users, Droplets, GraduationCap, Stethoscope, Home, Building, Gift } from "lucide-react"
import Header from "@/components/management/Header"
import Footer from "@/components/management/Footer"
import StripeCheckout from "@/components/StripeCheckout"

export default function Donate() {
  const [donationAmount, setDonationAmount] = useState("50")
  const [donationType, setDonationType] = useState("one-time")
  const [selectedProject, setSelectedProject] = useState("general")
  const [donorInfo, setDonorInfo] = useState({
    name: "",
    email: "",
  })
  const [showCheckout, setShowCheckout] = useState(false)

  const predefinedAmounts = ["25", "50", "100", "250", "500", "1000"]

  const projects = [
    {
      id: "general",
      title: "Where Most Needed",
      description: "Support our most urgent projects and operational needs",
      icon: <Heart className="h-6 w-6" />,
      color: "bg-red-500",
    },
    {
      id: "water",
      title: "Clean Water Initiative",
      description: "Provide clean water access to rural communities",
      icon: <Droplets className="h-6 w-6" />,
      color: "bg-blue-500",
      raised: 35000,
      goal: 50000,
    },
    {
      id: "education",
      title: "Education Support Program",
      description: "Support education for underprivileged children",
      icon: <GraduationCap className="h-6 w-6" />,
      color: "bg-green-500",
      raised: 22000,
      goal: 30000,
    },
    {
      id: "healthcare",
      title: "Healthcare Outreach",
      description: "Mobile healthcare services for remote areas",
      icon: <Stethoscope className="h-6 w-6" />,
      color: "bg-purple-500",
      raised: 18000,
      goal: 75000,
    },
    {
      id: "housing",
      title: "Safe Housing Project",
      description: "Build safe and affordable housing for families",
      icon: <Home className="h-6 w-6" />,
      color: "bg-orange-500",
      raised: 45000,
      goal: 100000,
    },
  ]

  const impactExamples = [
    { amount: 25, impact: "Provides clean water for one family for a month" },
    { amount: 50, impact: "Supplies school materials for 5 children" },
    { amount: 100, impact: "Funds healthcare services for 10 people" },
    { amount: 250, impact: "Supports a child's education for one semester" },
    { amount: 500, impact: "Builds a water well serving 50 families" },
    { amount: 1000, impact: "Funds a mobile health clinic for one month" },
  ]

  const handleDonateClick = () => {
    if (!donorInfo.name || !donorInfo.email) {
      alert("Please fill in your name and email address")
      return
    }
    setShowCheckout(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Make a Donation</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your generosity fuels our mission to create lasting change in communities across East Africa. Every
            donation, no matter the size, makes a meaningful impact.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Donation Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  Make Your Donation
                </CardTitle>
                <CardDescription>Choose your donation amount and project to support</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Donor Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="donor-name">Full Name *</Label>
                    <Input
                      id="donor-name"
                      value={donorInfo.name}
                      onChange={(e) => setDonorInfo({ ...donorInfo, name: e.target.value })}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="donor-email">Email Address *</Label>
                    <Input
                      id="donor-email"
                      type="email"
                      value={donorInfo.email}
                      onChange={(e) => setDonorInfo({ ...donorInfo, email: e.target.value })}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                {/* Donation Type */}
                <div>
                  <Label className="text-base font-medium mb-3 block">Donation Type</Label>
                  <RadioGroup value={donationType} onValueChange={setDonationType} className="flex gap-6">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="one-time" id="one-time" />
                      <Label htmlFor="one-time">One-time</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="monthly" id="monthly" />
                      <Label htmlFor="monthly">Monthly</Label>
                      <Badge variant="secondary">Recommended</Badge>
                    </div>
                  </RadioGroup>
                </div>

                {/* Amount Selection */}
                <div>
                  <Label className="text-base font-medium mb-3 block">Donation Amount (USD)</Label>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {predefinedAmounts.map((amount) => (
                      <Button
                        key={amount}
                        variant={donationAmount === amount ? "default" : "outline"}
                        onClick={() => setDonationAmount(amount)}
                        className="h-12"
                      >
                        ${amount}
                      </Button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">$</span>
                    <Input
                      type="number"
                      value={donationAmount}
                      onChange={(e) => setDonationAmount(e.target.value)}
                      placeholder="Enter custom amount"
                      min="1"
                    />
                  </div>
                </div>

                {/* Project Selection */}
                <div>
                  <Label className="text-base font-medium mb-3 block">Choose Project to Support</Label>
                  <div className="space-y-3">
                    {projects.map((project) => (
                      <div
                        key={project.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          selectedProject === project.id
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                        onClick={() => setSelectedProject(project.id)}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${project.color} text-white`}>{project.icon}</div>
                          <div className="flex-1">
                            <h3 className="font-medium">{project.title}</h3>
                            <p className="text-sm text-gray-600 mb-2">{project.description}</p>
                            {project.raised && project.goal && (
                              <div className="space-y-1">
                                <div className="flex justify-between text-sm">
                                  <span>${project.raised.toLocaleString()} raised</span>
                                  <span>${project.goal.toLocaleString()} goal</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-blue-600 h-2 rounded-full"
                                    style={{ width: `${(project.raised / project.goal) * 100}%` }}
                                  ></div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Donate Button */}
                <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
                  <DialogTrigger asChild>
                    <Button onClick={handleDonateClick} size="lg" className="w-full bg-red-600 hover:bg-red-700">
                      <Heart className="mr-2 h-5 w-5" />
                      Donate ${donationAmount} {donationType === "monthly" ? "/month" : ""}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Complete Your Donation</DialogTitle>
                    </DialogHeader>
                    <StripeCheckout
                      amount={Number.parseFloat(donationAmount)}
                      donationType={donationType}
                      projectId={selectedProject}
                      donorInfo={donorInfo}
                    />
                  </DialogContent>
                </Dialog>

                {/* Security Notice */}
                <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                  <Shield className="h-4 w-4" />
                  <span>Your donation is secure and encrypted. Tax-deductible receipts will be emailed to you.</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Impact Calculator */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-yellow-500" />
                  Your Impact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-blue-600">${donationAmount}</div>
                  <div className="text-sm text-gray-600">
                    {donationType === "monthly" ? "per month" : "one-time donation"}
                  </div>
                </div>
                <div className="text-sm text-gray-700">
                  {impactExamples.find((example) => Number.parseInt(donationAmount) >= example.amount)?.impact ||
                    "Every dollar makes a difference in someone's life"}
                </div>
              </CardContent>
            </Card>

            {/* Why Donate */}
            <Card>
              <CardHeader>
                <CardTitle>Why Your Donation Matters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div className="text-sm">
                    <strong>Direct Impact:</strong> 95% of donations go directly to programs
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div className="text-sm">
                    <strong>Transparency:</strong> Regular updates on how your money is used
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div className="text-sm">
                    <strong>Sustainability:</strong> Focus on long-term community development
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div className="text-sm">
                    <strong>Local Partnership:</strong> Working with community leaders
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Donors */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-green-500" />
                  Recent Supporters
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Anonymous</span>
                    <span className="font-medium">$500</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sarah M.</span>
                    <span className="font-medium">$100</span>
                  </div>
                  <div className="flex justify-between">
                    <span>John D.</span>
                    <span className="font-medium">$250</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Maria L.</span>
                    <span className="font-medium">$75</span>
                  </div>
                  <div className="text-center pt-2 border-t">
                    <span className="text-gray-600">Join 1,247+ donors this month</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Other Ways to Give */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Other Ways to Give</CardTitle>
            <CardDescription>Explore additional ways to support our mission</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Gift className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-medium mb-2">Legacy Giving</h3>
                <p className="text-sm text-gray-600">Include ELOHIM-LCSD in your will or estate planning</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Building className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-medium mb-2">Corporate Giving</h3>
                <p className="text-sm text-gray-600">Partner with us through corporate sponsorship programs</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Award className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-medium mb-2">In-Kind Donations</h3>
                <p className="text-sm text-gray-600">Donate goods, services, or equipment directly</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  )
}
