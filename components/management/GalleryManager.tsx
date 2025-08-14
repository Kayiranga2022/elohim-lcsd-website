"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, ImageIcon, Video, FolderPlus } from "lucide-react";

// Interfaces for data types
interface Album {
  id: number;
  name: string;
  description: string;
  cover_image: string;
  media_count: number;
  created_at: string;
}

interface Media {
  id: number;
  title: string;
  description: string;
  type: string;
  file_path: string;
  album_id: number;
  project_id: number;
  event_id: number;
  album_name: string;
  project_title: string;
  event_title: string;
  created_at: string;
}

// Main component for the gallery manager dashboard
export default function GalleryManager() {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [media, setMedia] = useState<Media[]>([]);
  const [loading, setLoading] = useState(true);
  const [albumDialogOpen, setAlbumDialogOpen] = useState(false);
  const [mediaDialogOpen, setMediaDialogOpen] = useState(false);
  const [editingAlbum, setEditingAlbum] = useState<Album | null>(null);
  const [editingMedia, setEditingMedia] = useState<Media | null>(null);

  // State for the album form data
  const [albumFormData, setAlbumFormData] = useState({
    name: "",
    description: "",
    cover_image: "",
  });

  // State for the media form data
  const [mediaFormData, setMediaFormData] = useState({
    title: "",
    description: "",
    type: "image",
    album_id: "",
    project_id: "",
    event_id: "",
  });

  // State for the file upload
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Fetch data on initial component mount
  useEffect(() => {
    fetchData();
  }, []);

  // Function to fetch all albums and media
  const fetchData = async () => {
    try {
      const [albumsRes, mediaRes] = await Promise.all([
        fetch("http://localhost:8080/elohim-lcsd-website/api/albums"),
        fetch("http://localhost:8080/elohim-lcsd-website/api/gallery"),
      ]);

      const [albumsData, mediaData] = await Promise.all([albumsRes.json(), mediaRes.json()]);

      // Set the fetched data to state
      setAlbums(albumsData);
      setMedia(mediaData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Handler for creating or updating an album
  const handleAlbumSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Updated album API endpoint
      const url = editingAlbum 
        ? `http://localhost:8080/elohim-lcsd-website/api/albums/${editingAlbum.id}` 
        : "http://localhost:8080/elohim-lcsd-website/api/albums";
      const method = editingAlbum ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(albumFormData),
      });

      if (response.ok) {
        fetchData();
        setAlbumDialogOpen(false);
        resetAlbumForm();
      }
    } catch (error) {
      console.error("Error saving album:", error);
    }
  };

  // Handler for creating or updating a media item
  const handleMediaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedFile) {
        // You should handle this with a user-friendly message
        console.error("Please select a file to upload.");
        return;
    }

    try {
      // Use FormData to handle file uploads
      const formData = new FormData();
      formData.append("title", mediaFormData.title);
      formData.append("description", mediaFormData.description);
      formData.append("type", mediaFormData.type);
      formData.append("file", selectedFile);
      formData.append("album_id", mediaFormData.album_id || "");
      formData.append("project_id", mediaFormData.project_id || "");
      formData.append("event_id", mediaFormData.event_id || "");

      // Updated gallery API endpoint
      const url = editingMedia 
        ? `http://localhost:8080/elohim-lcsd-website/api/gallery/${editingMedia.id}` 
        : "http://localhost:8080/elohim-lcsd-website/api/gallery";
      const method = editingMedia ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        body: formData, // No "Content-Type" header needed for FormData
      });

      if (response.ok) {
        fetchData();
        setMediaDialogOpen(false);
        resetMediaForm();
      }
    } catch (error) {
      console.error("Error saving media:", error);
    }
  };

  // Handler for deleting an album
  const handleDeleteAlbum = async (id: number) => {
    // Note: The original code used `confirm()`. In this environment, you should replace this with a custom modal UI.
    // For now, it is commented out for illustrative purposes.
    // if (confirm("Are you sure you want to delete this album? All media in this album will be unassigned.")) {
    try {
      // Updated album API endpoint
      const response = await fetch(`http://localhost:8080/elohim-lcsd-website/api/albums/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        fetchData();
      }
    } catch (error) {
      console.error("Error deleting album:", error);
    }
    // }
  };

  // Handler for deleting a media item
  const handleDeleteMedia = async (id: number) => {
    // Note: The original code used `confirm()`. In this environment, you should replace this with a custom modal UI.
    // For now, it is commented out for illustrative purposes.
    // if (confirm("Are you sure you want to delete this media item?")) {
    try {
      // Updated gallery API endpoint
      const response = await fetch(`http://localhost:8080/elohim-lcsd-website/api/gallery/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        fetchData();
      }
    } catch (error) {
      console.error("Error deleting media:", error);
    }
    // }
  };

  // Set the form data for editing an existing album
  const handleEditAlbum = (album: Album) => {
    setEditingAlbum(album);
    setAlbumFormData({
      name: album.name,
      description: album.description,
      cover_image: album.cover_image,
    });
    setAlbumDialogOpen(true);
  };

  // Set the form data for editing an existing media item
  const handleEditMedia = (mediaItem: Media) => {
    setEditingMedia(mediaItem);
    setMediaFormData({
      title: mediaItem.title,
      description: mediaItem.description,
      type: mediaItem.type,
      album_id: mediaItem.album_id?.toString() || "",
      project_id: mediaItem.project_id?.toString() || "",
      event_id: mediaItem.event_id?.toString() || "",
    });
    setMediaDialogOpen(true);
  };

  // Reset the album form fields and editing state
  const resetAlbumForm = () => {
    setEditingAlbum(null);
    setAlbumFormData({
      name: "",
      description: "",
      cover_image: "",
    });
  };

  // Reset the media form fields and editing state
  const resetMediaForm = () => {
    setEditingMedia(null);
    setMediaFormData({
      title: "",
      description: "",
      type: "image",
      album_id: "",
      project_id: "",
      event_id: "",
    });
    setSelectedFile(null);
  };

  return (
    <div className="space-y-6 p-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gallery Manager</h2>
          <p className="text-gray-600">Manage photo and video albums</p>
        </div>
        <div className="flex space-x-2">
          {/* Create/Edit Album Dialog */}
          <Dialog open={albumDialogOpen} onOpenChange={setAlbumDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" onClick={resetAlbumForm}>
                <FolderPlus className="h-4 w-4 mr-2" />
                Create Album
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingAlbum ? "Edit Album" : "Create New Album"}</DialogTitle>
                <DialogDescription>
                  {editingAlbum ? "Update album information" : "Create a new photo/video album"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAlbumSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="album-name">Album Name</Label>
                  <Input
                    id="album-name"
                    value={albumFormData.name}
                    onChange={(e) => setAlbumFormData({ ...albumFormData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="album-description">Description</Label>
                  <Textarea
                    id="album-description"
                    value={albumFormData.description}
                    onChange={(e) => setAlbumFormData({ ...albumFormData, description: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="album-cover">Cover Image URL</Label>
                  <Input
                    id="album-cover"
                    type="url"
                    value={albumFormData.cover_image}
                    onChange={(e) => setAlbumFormData({ ...albumFormData, cover_image: e.target.value })}
                    placeholder="https://example.com/cover.jpg"
                  />
                </div>

                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setAlbumDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">{editingAlbum ? "Update Album" : "Create Album"}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          {/* Upload/Edit Media Dialog */}
          <Dialog open={mediaDialogOpen} onOpenChange={setMediaDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetMediaForm}>
                <Plus className="h-4 w-4 mr-2" />
                Upload Media
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editingMedia ? "Edit Media" : "Upload New Media"}</DialogTitle>
                <DialogDescription>
                  {editingMedia ? "Update media information" : "Upload a new photo or video"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleMediaSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="media-title">Title</Label>
                    <Input
                      id="media-title"
                      value={mediaFormData.title}
                      onChange={(e) => setMediaFormData({ ...mediaFormData, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="media-type">Type</Label>
                    <Select
                      value={mediaFormData.type}
                      onValueChange={(value) => setMediaFormData({ ...mediaFormData, type: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="image">Image</SelectItem>
                        <SelectItem value="video">Video</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="media-description">Description</Label>
                  <Textarea
                    id="media-description"
                    value={mediaFormData.description}
                    onChange={(e) => setMediaFormData({ ...mediaFormData, description: e.target.value })}
                    rows={2}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="media-file">Media File</Label>
                  <Input
                    id="media-file"
                    type="file"
                    onChange={(e) => setSelectedFile(e.target.files ? e.target.files[0] : null)}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="media-album">Album</Label>
                    <Select
                      value={mediaFormData.album_id}
                      onValueChange={(value) => setMediaFormData({ ...mediaFormData, album_id: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select album" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">No Album</SelectItem>
                        {albums.map((album) => (
                          <SelectItem key={album.id} value={album.id.toString()}>
                            {album.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="media-project">Project Tag</Label>
                    <Input
                      id="media-project"
                      value={mediaFormData.project_id}
                      onChange={(e) => setMediaFormData({ ...mediaFormData, project_id: e.target.value })}
                      placeholder="Project ID"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="media-event">Event Tag</Label>
                    <Input
                      id="media-event"
                      value={mediaFormData.event_id}
                      onChange={(e) => setMediaFormData({ ...mediaFormData, event_id: e.target.value })}
                      placeholder="Event ID"
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setMediaDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">{editingMedia ? "Update Media" : "Upload Media"}</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="albums" className="space-y-4">
        <TabsList>
          <TabsTrigger value="albums">Albums</TabsTrigger>
          <TabsTrigger value="media">All Media</TabsTrigger>
        </TabsList>

        {/* Albums View */}
        <TabsContent value="albums">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                  <CardHeader>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2 mt-2"></div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {albums.map((album) => (
                <Card key={album.id} className="hover:shadow-lg transition-shadow">
                  <div className="h-48 bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center rounded-t-lg overflow-hidden">
                    {album.cover_image ? (
                      <img
                        src={album.cover_image || "https://placehold.co/600x400/E5E7EB/4B5563?text=No+Image"}
                        alt={album.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImageIcon className="h-16 w-16 text-white" />
                    )}
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{album.name}</CardTitle>
                        <CardDescription>
                          <Badge variant="secondary">{album.media_count} items</Badge>
                        </CardDescription>
                      </div>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm" onClick={() => handleEditAlbum(album)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDeleteAlbum(album.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    {album.description && <p className="text-sm text-gray-600 line-clamp-2">{album.description}</p>}
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Media View */}
        <TabsContent value="media">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-32 bg-gray-200 rounded-t-lg"></div>
                  <CardContent className="p-3">
                    <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {media.map((item) => (
                <Card key={item.id} className="hover:shadow-lg transition-shadow">
                  <div className="h-32 bg-gray-100 flex items-center justify-center relative rounded-t-lg overflow-hidden">
                    {item.type === "image" ? (
                      <img
                        src={item.file_path || "https://placehold.co/600x400/E5E7EB/4B5563?text=No+Image"}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Video className="h-8 w-8 text-gray-400" />
                    )}
                    <div className="absolute top-2 right-2 flex space-x-1">
                      <Button variant="ghost" size="sm" onClick={() => handleEditMedia(item)}>
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDeleteMedia(item.id)}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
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
                          {item.project_title}
                        </Badge>
                      )}
                      {item.event_title && (
                        <Badge variant="default" className="text-xs">
                          {item.event_title}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
