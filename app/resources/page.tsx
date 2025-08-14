"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Download, Search, Filter, Calendar } from "lucide-react"
import Header from "@/components/management/Header"
import Footer from "@/components/management/Footer"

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

export default function ResourcesPage() {
  const [resources, setResources] = useState<Resource[]>([])
  const [filteredResources, setFilteredResources] = useState<Resource[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")

  useEffect(() => {
    fetchResources()
  }, [])

  useEffect(() => {
    filterResources()
  }, [resources, searchTerm, categoryFilter])

  const fetchResources = async () => {
    try {
      const response = await fetch("http://localhost:8080/elohim-lcsd-website/api/resources")
      const data = await response.json()
      setResources(data)
    } catch (error) {
      console.error("Error fetching resources:", error)
    } finally {
      setLoading(false)
    }
  }

  const filterResources = () => {
    let filtered = resources

    if (searchTerm) {
      filtered = filtered.filter(
        (resource) =>
          resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          resource.category.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter((resource) => resource.category === categoryFilter)
    }

    // Sort by created date (newest first)
    filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

    setFilteredResources(filtered)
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

  const getFileIcon = (fileType: string) => {
    return <FileText className="h-8 w-8 text-gray-400" />
  }

  const categories = [...new Set(resources.map((r) => r.category))].filter(Boolean)

  const handleDownload = (resource: Resource) => {
    window.open(resource.file_path, "_blank")
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-green-700 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Resources & Downloads</h1>
            <p className="text-xl lg:text-2xl text-green-100 mb-8">
              Access our reports, research papers, guidelines, and other valuable resources for sustainable development
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search resources..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Filter className="h-4 w-4" />
              <span>{filteredResources.length} resources found</span>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Available Resources</h2>
            <p className="text-lg text-gray-600">
              Download our latest reports, research findings, and educational materials
            </p>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
          ) : filteredResources.length === 0 ? (
            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No resources found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search criteria or filters to find what you're looking for.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("")
                    setCategoryFilter("all")
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredResources.map((resource) => (
                <Card key={resource.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        {getFileIcon(resource.file_type)}
                        <div>
                          <Badge className={getCategoryColor(resource.category)}>{resource.category}</Badge>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => handleDownload(resource)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                    <CardTitle className="text-lg line-clamp-2">{resource.title}</CardTitle>
                    <CardDescription className="flex items-center gap-4 text-sm">
                      <span className="text-gray-500">{resource.file_type.split("/")[1]?.toUpperCase() || "FILE"}</span>
                      <span className="text-gray-500">{formatFileSize(resource.file_size)}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {resource.description && <p className="text-gray-600 mb-4 line-clamp-3">{resource.description}</p>}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Calendar className="h-3 w-3" />
                        <span>Added {new Date(resource.created_at).toLocaleDateString()}</span>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => handleDownload(resource)}>
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Categories Overview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Resource Categories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our resources are organized into different categories to help you find exactly what you need
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => {
              const categoryResources = resources.filter((r) => r.category === category)
              return (
                <Card
                  key={category}
                  className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setCategoryFilter(category)}
                >
                  <CardContent className="text-center space-y-4">
                    <div className="flex items-center justify-center">
                      <Badge className={getCategoryColor(category)} variant="secondary">
                        {category}
                      </Badge>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">{category}</h3>
                    <p className="text-sm text-gray-600">
                      {categoryResources.length} {categoryResources.length === 1 ? "resource" : "resources"} available
                    </p>
                    <Button variant="outline" size="sm">
                      Browse {category}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
