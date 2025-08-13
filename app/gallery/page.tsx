"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { ImageIcon, Video, Search, Filter, Play } from "lucide-react"
import Header from "@/components/management/Header"
import Footer from "@/components/management/Footer"

interface Album {
  id: number
  name: string
  description: string
  cover_image: string
  media_count: number
  created_at: string
}

interface Media {
  id: number
  title: string
  description: string
  type: string
  file_path: string
  album_id: number
  project_id: number
  event_id: number
  album_name: string
  project_title: string
  event_title: string
  created_at: string
}

export default function GalleryPage() {
  const [albums, setAlbums] = useState<Album[]>([])
  const [media, setMedia] = useState<Media[]>([])
  const [filteredMedia, setFilteredMedia] = useState<Media[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [albumFilter, setAlbumFilter] = useState("all")
  const [selectedMedia, setSelectedMedia] = useState<Media | null>(null)

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    filterMedia()
  }, [media, searchTerm, typeFilter, albumFilter])

  const fetchData = async () => {
    try {
      const [albumsRes, mediaRes] = await Promise.all([
        fetch("http://localhost:8080/elohim-lcsd-website/api/albums"),
        fetch("http://localhost:8080/elohim-lcsd-website/api/gallery"),
      ])

      const [albumsData, mediaData] = await Promise.all([albumsRes.json(), mediaRes.json()])

      setAlbums(albumsData)
      setMedia(mediaData)
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  const filterMedia = () => {
    let filtered = media

    if (searchTerm) {
      filtered = filtered.filter(
        (item) =>
          item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.album_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.project_title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.event_title?.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter((item) => item.type === typeFilter)
    }

    if (albumFilter !== "all") {
      filtered = filtered.filter((item) => item.album_id?.toString() === albumFilter)
    }

    // Sort by created date (newest first)
    filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

    setFilteredMedia(filtered)
  }

  const getAlbumMedia = (albumId: number) => {
    return media.filter((item) => item.album_id === albumId)
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-green-700 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Photo & Video Gallery</h1>
            <p className="text-xl lg:text-2xl text-green-100 mb-8">
              Explore our visual journey through projects, events, and community impact moments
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
                  placeholder="Search gallery..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="image">Images</SelectItem>
                  <SelectItem value="video">Videos</SelectItem>
                </SelectContent>
              </Select>
              <Select value={albumFilter} onValueChange={setAlbumFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="All Albums" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Albums</SelectItem>
                  {albums.map((album) => (
                    <SelectItem key={album.id} value={album.id.toString()}>
                      {album.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Filter className="h-4 w-4" />
              <span>{filteredMedia.length} items found</span>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="albums" className="space-y-8">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
              <TabsTrigger value="albums">Albums</TabsTrigger>
              <TabsTrigger value="all-media">All Media</TabsTrigger>
            </TabsList>

            <TabsContent value="albums">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Photo Albums</h2>
                <p className="text-lg text-gray-600">
                  Browse our organized collections of photos and videos from various projects and events
                </p>
              </div>

              {loading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <Card key={i} className="animate-pulse">
                      <div className="h-64 bg-gray-200"></div>
                      <div className="p-4">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {albums.map((album) => (
                    <Card key={album.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="h-64 bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center relative">
                        {album.cover_image ? (
                          <img
                            src={album.cover_image || "/placeholder.svg"}
                            alt={album.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="h-16 w-16 text-white" />
                        )}
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                          <Button variant="secondary">View Album ({album.media_count} items)</Button>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-lg mb-2">{album.name}</h3>
                        {album.description && <p className="text-gray-600 text-sm line-clamp-2">{album.description}</p>}
                        <div className="flex items-center justify-between mt-3">
                          <Badge variant="secondary">{album.media_count} items</Badge>
                          <span className="text-xs text-gray-500">
                            {new Date(album.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="all-media">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">All Media</h2>
                <p className="text-lg text-gray-600">
                  Browse all photos and videos from our projects, events, and activities
                </p>
              </div>

              {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <Card key={i} className="animate-pulse">
                      <div className="aspect-square bg-gray-200"></div>
                    </Card>
                  ))}
                </div>
              ) : filteredMedia.length === 0 ? (
                <div className="text-center py-16">
                  <div className="max-w-md mx-auto">
                    <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <Search className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No media found</h3>
                    <p className="text-gray-600 mb-4">
                      Try adjusting your search criteria or filters to find what you're looking for.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSearchTerm("")
                        setTypeFilter("all")
                        setAlbumFilter("all")
                      }}
                    >
                      Clear Filters
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filteredMedia.map((item) => (
                    <Dialog key={item.id}>
                      <DialogTrigger asChild>
                        <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                          <div className="aspect-square bg-gray-100 flex items-center justify-center relative">
                            {item.type === "image" ? (
                              <img
                                src={item.file_path || "/placeholder.svg"}
                                alt={item.title}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
                                <Play className="h-12 w-12 text-white" />
                              </div>
                            )}
                            {item.type === "video" && (
                              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                <div className="bg-white/90 rounded-full p-2">
                                  <Video className="h-6 w-6 text-gray-700" />
                                </div>
                              </div>
                            )}
                          </div>
                          <CardContent className="p-3">
                            <h4 className="font-medium text-sm line-clamp-1">{item.title}</h4>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {item.album_name && (
                                <Badge variant="outline" className="text-xs">
                                  {item.album_name}
                                </Badge>
                              )}
                              {item.project_title && (
                                <Badge variant="secondary" className="text-xs">
                                  Project
                                </Badge>
                              )}
                              {item.event_title && (
                                <Badge variant="default" className="text-xs">
                                  Event
                                </Badge>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <div className="space-y-4">
                          <div className="aspect-video bg-gray-100 flex items-center justify-center">
                            {item.type === "image" ? (
                              <img
                                src={item.file_path || "/placeholder.svg"}
                                alt={item.title}
                                className="max-w-full max-h-full object-contain"
                              />
                            ) : (
                              <video src={item.file_path} controls className="max-w-full max-h-full">
                                Your browser does not support the video tag.
                              </video>
                            )}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                            {item.description && <p className="text-gray-600 mb-4">{item.description}</p>}
                            <div className="flex flex-wrap gap-2">
                              {item.album_name && <Badge variant="outline">Album: {item.album_name}</Badge>}
                              {item.project_title && <Badge variant="secondary">Project: {item.project_title}</Badge>}
                              {item.event_title && <Badge variant="default">Event: {item.event_title}</Badge>}
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  )
}
