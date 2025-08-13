"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, Calendar, User } from "lucide-react"

interface ContactMessage {
  id: number
  name: string
  email: string
  phone: string
  subject: string
  message: string
  status: "unread" | "read" | "replied"
  created_at: string
}

export default function ContactManager() {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null)

  useEffect(() => {
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    try {
      const response = await fetch("/api/contact")
      const data = await response.json()
      setMessages(data.records || [])
    } catch (error) {
      console.error("Error fetching messages:", error)
    } finally {
      setLoading(false)
    }
  }

  const updateMessageStatus = async (id: number, status: string) => {
    try {
      await fetch("/api/contact", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      })
      fetchMessages()
    } catch (error) {
      console.error("Error updating message status:", error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "unread":
        return "bg-red-100 text-red-800"
      case "read":
        return "bg-yellow-100 text-yellow-800"
      case "replied":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredMessages = (status: string) => {
    if (status === "all") return messages
    return messages.filter((message) => message.status === status)
  }

  if (loading) {
    return <div className="flex justify-center p-8">Loading messages...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Contact Messages</h2>
        <div className="flex gap-2">
          <Badge variant="outline">{messages.filter((m) => m.status === "unread").length} Unread</Badge>
          <Badge variant="outline">{messages.length} Total</Badge>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Messages ({messages.length})</TabsTrigger>
          <TabsTrigger value="unread">Unread ({messages.filter((m) => m.status === "unread").length})</TabsTrigger>
          <TabsTrigger value="read">Read ({messages.filter((m) => m.status === "read").length})</TabsTrigger>
          <TabsTrigger value="replied">Replied ({messages.filter((m) => m.status === "replied").length})</TabsTrigger>
        </TabsList>

        {["all", "unread", "read", "replied"].map((status) => (
          <TabsContent key={status} value={status} className="space-y-4">
            {filteredMessages(status).map((message) => (
              <Card key={message.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {message.name}
                        <Badge className={getStatusColor(message.status)}>{message.status}</Badge>
                      </CardTitle>
                      <CardDescription className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {message.email}
                        </span>
                        {message.phone && (
                          <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {message.phone}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(message.created_at).toLocaleDateString()}
                        </span>
                      </CardDescription>
                    </div>
                    <Select value={message.status} onValueChange={(value) => updateMessageStatus(message.id, value)}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="unread">Unread</SelectItem>
                        <SelectItem value="read">Read</SelectItem>
                        <SelectItem value="replied">Replied</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="font-medium">{message.subject}</h4>
                    <p className="text-sm text-gray-600 line-clamp-3">{message.message}</p>
                    <Button variant="outline" size="sm" onClick={() => setSelectedMessage(message)}>
                      View Full Message
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        ))}
      </Tabs>

      {selectedMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{selectedMessage.subject}</CardTitle>
                  <CardDescription>
                    From: {selectedMessage.name} ({selectedMessage.email})
                  </CardDescription>
                </div>
                <Button variant="outline" onClick={() => setSelectedMessage(null)}>
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Message:</h4>
                  <p className="whitespace-pre-wrap">{selectedMessage.message}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => {
                      updateMessageStatus(selectedMessage.id, "replied")
                      setSelectedMessage(null)
                    }}
                  >
                    Mark as Replied
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() =>
                      window.open(`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`)
                    }
                  >
                    Reply via Email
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
