"use client"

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
  DialogFooter,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Calendar, MapPin, DollarSign } from "lucide-react"

// Define the shape of a Project object
interface Project {
  id: number
  title: string
  description: string
  category: string
  location: string
  donor: string
  start_date: string
  end_date: string
  status: string
  images: string
  created_at: string
}

const API_BASE = "http://localhost:8080/elohim-lcsd-website/api"

export default function ProjectManager() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [projectToDelete, setProjectToDelete] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    donor: "",
    start_date: "",
    end_date: "",
    status: "planning",
    images: [] as string[],
  })

  // Fetch projects on mount
  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const response = await fetch(`${API_BASE}/projects`)
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
      const data = await response.json()
      setProjects(data)
    } catch (error) {
      console.error("Error fetching projects:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingProject ? `${API_BASE}/projects/${editingProject.id}` : `${API_BASE}/projects`
      const method = editingProject ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        fetchProjects()
        setDialogOpen(false)
        resetForm()
      } else {
        const errorData = await response.json()
        console.error("Error saving project:", errorData.message)
      }
    } catch (error) {
      console.error("Error saving project:", error)
    }
  }

  const handleDeleteClick = (id: number) => {
    setProjectToDelete(id)
    setShowDeleteDialog(true)
  }

  const confirmDelete = async () => {
    if (projectToDelete === null) return
    try {
      const response = await fetch(`${API_BASE}/projects/${projectToDelete}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      })
      if (response.ok) fetchProjects()
      else {
        const errorData = await response.json()
        console.error("Error deleting project:", errorData.message)
      }
    } catch (error) {
      console.error("Error deleting project:", error)
    } finally {
      setShowDeleteDialog(false)
      setProjectToDelete(null)
    }
  }

  const handleEdit = (project: Project) => {
    setEditingProject(project)
    setFormData({
      title: project.title,
      description: project.description,
      category: project.category,
      location: project.location,
      donor: project.donor,
      start_date: project.start_date.split("T")[0],
      end_date: project.end_date.split("T")[0],
      status: project.status,
      images: project.images ? JSON.parse(project.images) : [],
    })
    setDialogOpen(true)
  }

  const resetForm = () => {
    setEditingProject(null)
    setFormData({
      title: "",
      description: "",
      category: "",
      location: "",
      donor: "",
      start_date: "",
      end_date: "",
      status: "planning",
      images: [],
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800"
      case "active": return "bg-blue-100 text-blue-800"
      case "planning": return "bg-yellow-100 text-yellow-800"
      case "on_hold": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Projects Manager</h2>
          <p className="text-gray-600">Manage your organization's projects and programs</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}><Plus className="h-4 w-4 mr-2" />Add Project</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingProject ? "Edit Project" : "Add New Project"}</DialogTitle>
              <DialogDescription>
                {editingProject ? "Update project information" : "Create a new project for your organization"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Form fields omitted for brevity, same as before */}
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
          {projects.map(project => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <Badge className={getStatusColor(project.status)}>{project.status}</Badge>
                      <span className="text-sm text-gray-500">{project.category}</span>
                    </CardDescription>
                  </div>
                  <div className="flex space-x-1">
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(project)}><Edit className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDeleteClick(project.id)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">{project.description}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gray-400" /><span>{project.location}</span></div>
                  <div className="flex items-center gap-2"><DollarSign className="h-4 w-4 text-gray-400" /><span>{project.donor}</span></div>
                  <div className="flex items-center gap-2"><Calendar className="h-4 w-4 text-gray-400" /><span>{new Date(project.start_date).toLocaleDateString()}</span>{project.end_date && <span>- {new Date(project.end_date).toLocaleDateString()}</span>}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>This action cannot be undone. This will permanently delete the project from your records.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>Cancel</Button>
            <Button variant="destructive" onClick={confirmDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
