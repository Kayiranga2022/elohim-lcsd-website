"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Download, FileText, Calendar } from "lucide-react"

interface Resource {
  id: number
  title: string
  description: string
  category: string
  file_path: string
  file_type: string
  file_size: number
  created_at: string
}

export default function ResourceManager() {
  const [resources, setResources] = useState<Resource[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingResource, setEditingResource] = useState<Resource | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    file_path: "",
    file_type: "",
    file_size: 0,
  })

  const categories = [
    "Reports",
    "Guidelines",
    "Research Papers",
    "Policy Documents",
    "Training Materials",
    "Impact Assessments",
    "Annual Reports",
    "Project Proposals",
    "Other",
  ]

  useEffect(() => {
    fetchResources()
  }, [])

  const fetchResources = async () => {
    try {
      const response = await fetch("http://localhost:8080/resources")
      const data = await response.json()
      setResources(data)
    } catch (error) {
      console.error("Error fetching resources:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const url = editingResource
        ? `http://localhost:8080/resources/${editingResource.id}`
        : "http://localhost:8080/resources"

      const method = editingResource ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        fetchResources()
        setDialogOpen(false)
        resetForm()
      }
    } catch (error) {
      console.error("Error saving resource:", error)
    }
  }

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this resource?")) {
      try {
        const response = await fetch(`http://localhost:8080/resources/${id}`, {
          method: "DELETE",
        })

        if (response.ok) {
          fetchResources()
        }
      } catch (error) {
        console.error("Error deleting resource:", error)
      }
    }
  }

  const handleEdit = (resource: Resource) => {
    setEditingResource(resource)
    setFormData({
      title: resource.title,
      description: resource.description,
      category: resource.category,
      file_path: resource.file_path,
      file_type: resource.file_type,
      file_size: resource.file_size,
    })
    setDialogOpen(true)
  }

  const resetForm = () => {
    setEditingResource(null)
    setFormData({
      title: "",
      description: "",
      category: "",
      file_path: "",
      file_type: "",
      file_size: 0,
    })
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      Reports: "bg-blue-100 text-blue-800",
      Guidelines: "bg-green-100 text-green-800",
      "Research Papers": "bg-purple-100 text-purple-800",
      "Policy Documents": "bg-red-100 text-red-800",
      "Training Materials": "bg-yellow-100 text-yellow-800",
      "Impact Assessments": "bg-indigo-100 text-indigo-800",
      "Annual Reports": "bg-pink-100 text-pink-800",
      "Project Proposals": "bg-orange-100 text-orange-800",
      Other: "bg-gray-100 text-gray-800",
    }
    return colors[category] || colors["Other"]
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Resource Manager</h2>
          <p className="text-gray-600">Manage documents, reports, and downloadable resources</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="h-4 w-4 mr-2" />
              Upload Resource
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingResource ? "Edit Resource" : "Upload New Resource"}</DialogTitle>
              <DialogDescription>
                {editingResource ? "Update resource information" : "Upload a new document or resource"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Resource Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  placeholder="Brief description of the resource"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="file_type">File Type</Label>
                  <Select
                    value={formData.file_type}
                    onValueChange={(value) => setFormData({ ...formData, file_type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select file type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="application/pdf">PDF</SelectItem>
                      <SelectItem value="application/msword">Word Document</SelectItem>
                      <SelectItem value="application/vnd.ms-excel">Excel</SelectItem>
                      <SelectItem value="application/vnd.ms-powerpoint">PowerPoint</SelectItem>
                      <SelectItem value="text/plain">Text File</SelectItem>
                      <SelectItem value="image/jpeg">JPEG Image</SelectItem>
                      <SelectItem value="image/png">PNG Image</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="file_path">File URL</Label>
                  <Input
                    id="file_path"
                    type="url"
                    value={formData.file_path}
                    onChange={(e) => setFormData({ ...formData, file_path: e.target.value })}
                    placeholder="https://example.com/document.pdf"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="file_size">File Size (bytes)</Label>
                  <Input
                    id="file_size"
                    type="number"
                    value={formData.file_size}
                    onChange={(e) => setFormData({ ...formData, file_size: Number.parseInt(e.target.value) || 0 })}
                    placeholder="File size in bytes"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">{editingResource ? "Update Resource" : "Upload Resource"}</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource) => (
            <Card key={resource.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="text-lg line-clamp-2">{resource.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <Badge className={getCategoryColor(resource.category)}>{resource.category}</Badge>
                      <span className="text-xs text-gray-500">{formatFileSize(resource.file_size)}</span>
                    </CardDescription>
                  </div>
                  <div className="flex space-x-1">
                    <Button variant="ghost" size="sm" onClick={() => window.open(resource.file_path, "_blank")}>
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(resource)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(resource.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-500">
                    {resource.file_type.split("/")[1]?.toUpperCase() || "FILE"}
                  </span>
                </div>
                {resource.description && (
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">{resource.description}</p>
                )}
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Calendar className="h-3 w-3" />
                  <span>Uploaded {new Date(resource.created_at).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
