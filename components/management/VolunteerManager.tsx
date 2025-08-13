"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, Calendar, User, Clock, Award } from "lucide-react"

interface Volunteer {
  id: number
  name: string
  email: string
  phone: string
  skills: string
  availability: string
  experience: string
  motivation: string
  status: "pending" | "approved" | "rejected"
  created_at: string
}

export default function VolunteerManager() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedVolunteer, setSelectedVolunteer] = useState<Volunteer | null>(null)

  useEffect(() => {
    fetchVolunteers()
  }, [])

  const fetchVolunteers = async () => {
    try {
      const response = await fetch("/api/volunteers")
      const data = await response.json()
      setVolunteers(data.records || [])
    } catch (error) {
      console.error("Error fetching volunteers:", error)
    } finally {
      setLoading(false)
    }
  }

  const updateVolunteerStatus = async (id: number, status: string) => {
    try {
      await fetch("/api/volunteers", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      })
      fetchVolunteers()
    } catch (error) {
      console.error("Error updating volunteer status:", error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "approved":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredVolunteers = (status: string) => {
    if (status === "all") return volunteers
    return volunteers.filter((volunteer) => volunteer.status === status)
  }

  if (loading) {
    return <div className="flex justify-center p-8">Loading volunteers...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Volunteer Applications</h2>
        <div className="flex gap-2">
          <Badge variant="outline">{volunteers.filter((v) => v.status === "pending").length} Pending</Badge>
          <Badge variant="outline">{volunteers.length} Total</Badge>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Applications ({volunteers.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({volunteers.filter((v) => v.status === "pending").length})</TabsTrigger>
          <TabsTrigger value="approved">
            Approved ({volunteers.filter((v) => v.status === "approved").length})
          </TabsTrigger>
          <TabsTrigger value="rejected">
            Rejected ({volunteers.filter((v) => v.status === "rejected").length})
          </TabsTrigger>
        </TabsList>

        {["all", "pending", "approved", "rejected"].map((status) => (
          <TabsContent key={status} value={status} className="space-y-4">
            {filteredVolunteers(status).map((volunteer) => (
              <Card key={volunteer.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {volunteer.name}
                        <Badge className={getStatusColor(volunteer.status)}>{volunteer.status}</Badge>
                      </CardTitle>
                      <CardDescription className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {volunteer.email}
                        </span>
                        {volunteer.phone && (
                          <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {volunteer.phone}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(volunteer.created_at).toLocaleDateString()}
                        </span>
                      </CardDescription>
                    </div>
                    <Select
                      value={volunteer.status}
                      onValueChange={(value) => updateVolunteerStatus(volunteer.id, value)}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="approved">Approved</SelectItem>
                        <SelectItem value="rejected">Rejected</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4" />
                        <span className="font-medium">Skills:</span>
                        <span className="text-gray-600">{volunteer.skills || "Not specified"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span className="font-medium">Availability:</span>
                        <span className="text-gray-600">{volunteer.availability || "Not specified"}</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setSelectedVolunteer(volunteer)}>
                      View Full Application
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        ))}
      </Tabs>

      {selectedVolunteer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{selectedVolunteer.name}</CardTitle>
                  <CardDescription>
                    {selectedVolunteer.email} • Applied on {new Date(selectedVolunteer.created_at).toLocaleDateString()}
                  </CardDescription>
                </div>
                <Button variant="outline" onClick={() => setSelectedVolunteer(null)}>
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Contact Information:</h4>
                    <p>Email: {selectedVolunteer.email}</p>
                    <p>Phone: {selectedVolunteer.phone || "Not provided"}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Availability:</h4>
                    <p>{selectedVolunteer.availability || "Not specified"}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Skills:</h4>
                  <p>{selectedVolunteer.skills || "Not specified"}</p>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Experience:</h4>
                  <p className="whitespace-pre-wrap">{selectedVolunteer.experience || "Not provided"}</p>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Motivation:</h4>
                  <p className="whitespace-pre-wrap">{selectedVolunteer.motivation || "Not provided"}</p>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button
                    onClick={() => {
                      updateVolunteerStatus(selectedVolunteer.id, "approved")
                      setSelectedVolunteer(null)
                    }}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Approve Application
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => {
                      updateVolunteerStatus(selectedVolunteer.id, "rejected")
                      setSelectedVolunteer(null)
                    }}
                  >
                    Reject Application
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() =>
                      window.open(`mailto:${selectedVolunteer.email}?subject=Volunteer Application Update`)
                    }
                  >
                    Send Email
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
