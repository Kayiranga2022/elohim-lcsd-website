"use client";

import React, { useState, useEffect, useRef } from "react";

// --- START: Mock Shadcn/UI and Lucide-react components for a self-contained app ---
// These are included to make the component runnable without external dependencies.
interface ComponentProps {
  children: React.ReactNode;
  className?: string;
}

interface ButtonProps {
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  variant?: "default" | "outline" | "ghost" | "destructive";
  size?: "default" | "sm";
  type?: "button" | "submit" | "reset";
  className?: string;
}

interface InputProps {
  id: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean;
  type?: string;
  placeholder?: string;
  className?: string;
}

interface LabelProps {
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}

interface TextareaProps {
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
  rows?: number;
  placeholder?: string;
  className?: string;
}

// Corrected Select and its children to fix the prop-passing error
interface CustomSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  children: React.ReactNode;
}

interface SelectItemProps {
  value: string;
  children: React.ReactNode;
  // This prop is now mandatory as it's passed from the parent Select component.
  onSelect: (value: string) => void;
}

const Select = ({ value, onValueChange, placeholder, children }: CustomSelectProps) => {
  const [open, setOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  // Close the dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [selectRef]);

  // Use a type guard to safely find the selected item and its children
  const selectedItem = React.Children.toArray(children).find(
    (child): child is React.ReactElement<SelectItemProps> =>
      React.isValidElement(child) && child.props.value === value
  );

  // Safely get the display value
  const displayValue = selectedItem
    ? selectedItem.props.children
    : <span className="text-gray-500">{placeholder}</span>;

  return (
    <div className="relative" ref={selectRef}>
      <div
        className="flex h-9 w-full cursor-pointer items-center justify-between rounded-md border border-gray-200 bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950"
        onClick={() => setOpen(!open)}
      >
        <div className="flex-1 text-left">
          {displayValue}
        </div>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`h-4 w-4 shrink-0 opacity-50 transition-transform duration-200 ${open ? 'rotate-180' : 'rotate-0'}`}><polyline points="6 9 12 15 18 9"/></svg>
      </div>
      {open && (
        <div className="absolute z-10 mt-1 w-full rounded-md border border-gray-200 bg-white shadow-lg max-h-48 overflow-y-auto">
          {React.Children.map(children, (child) => {
            if (React.isValidElement(child)) {
              // Pass the necessary functions directly to the child
              return React.cloneElement(child, {
                onSelect: (itemValue: string) => {
                  onValueChange(itemValue);
                  setOpen(false);
                },
              });
            }
            return child;
          })}
        </div>
      )}
    </div>
  );
};

const SelectItem = ({ value, children, onSelect }: SelectItemProps) => {
  return (
    <div
      className="relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-gray-100 data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
      onClick={() => onSelect(value)}
    >
      {children}
    </div>
  );
};
// End of corrected Select components

interface DialogProps {
  children: React.ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface IconProps {
  className?: string;
}

// Mock Component implementations
const Card = ({ children, className = "" }: ComponentProps) => <div className={`bg-white border rounded-xl shadow-sm ${className}`}>{children}</div>;
const CardHeader = ({ children, className = "" }: ComponentProps) => <div className={`p-6 pb-2 ${className}`}>{children}</div>;
const CardContent = ({ children, className = "" }: ComponentProps) => <div className={`p-6 pt-0 ${className}`}>{children}</div>;
const CardTitle = ({ children, className = "" }: ComponentProps) => <h3 className={`text-lg font-semibold leading-none tracking-tight ${className}`}>{children}</h3>;
const CardDescription = ({ children, className = "" }: ComponentProps) => <p className={`text-sm text-gray-500 ${className}`}>{children}</p>;
const Button = ({ children, onClick, variant = "default", size = "default", type = "button", className = "" }: ButtonProps) => {
  const baseStyle = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:pointer-events-none disabled:opacity-50";
  const variants = {
    default: "bg-gray-900 text-gray-50 shadow hover:bg-gray-900/90",
    outline: "border border-gray-200 bg-white shadow-sm hover:bg-gray-100 hover:text-gray-900",
    ghost: "hover:bg-gray-100 hover:text-gray-900",
    destructive: "bg-red-500 text-gray-50 shadow-sm hover:bg-red-500/90",
  };
  const sizes = {
    default: "h-9 px-4 py-2",
    sm: "h-8 rounded-md px-3 text-xs",
  };
  return (
    <button type={type} onClick={onClick} className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </button>
  );
};
const Input = ({ id, value, onChange, required, type = "text", placeholder = "", className = "" }: InputProps) => (
  <input
    id={id}
    value={value}
    onChange={onChange}
    required={required}
    type={type}
    placeholder={placeholder}
    className={`flex h-9 w-full rounded-md border border-gray-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
  />
);
const Label = ({ htmlFor, children, className = "" }: LabelProps) => (
  <label htmlFor={htmlFor} className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`}>
    {children}
  </label>
);
const Textarea = ({ id, value, onChange, required, rows, placeholder = "", className = "" }: TextareaProps) => (
  <textarea
    id={id}
    value={value}
    onChange={onChange}
    required={required}
    rows={rows}
    placeholder={placeholder}
    className={`flex min-h-[60px] w-full rounded-md border border-gray-200 bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
  />
);
const Dialog = ({ children, open, onOpenChange }: DialogProps) => (
  <div className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 ${open ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
    {open && (
      <div className="fixed inset-0 bg-black/50" onClick={() => onOpenChange(false)}></div>
    )}
    {children}
  </div>
);
const DialogContent = ({ children, className = "" }: ComponentProps) => (
  <div className={`fixed z-50 p-6 bg-white rounded-lg shadow-lg max-w-lg w-full transition-all duration-300 transform scale-95 ${className}`}>
    {children}
  </div>
);
const DialogHeader = ({ children, className = "" }: ComponentProps) => <div className={`flex flex-col space-y-1.5 text-center sm:text-left ${className}`}>{children}</div>;
const DialogTitle = ({ children, className = "" }: ComponentProps) => <h3 className={`text-lg font-semibold leading-none tracking-tight ${className}`}>{children}</h3>;
const DialogDescription = ({ children, className = "" }: ComponentProps) => <p className={`text-sm text-gray-500 ${className}`}>{children}</p>;
const DialogTrigger = ({ children }: ComponentProps) => <div className="inline-block">{children}</div>;
const Badge = ({ children, className = "" }: ComponentProps) => <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>{children}</span>;

// Mock Lucide-react icons
const Plus = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14M12 5v14"/></svg>;
const Edit = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;
const Trash2 = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>;
const Download = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>;
const FileText = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 12h6"/><path d="M9 16h6"/></svg>;
const Calendar = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>;
// --- END: Mock Shadcn/UI and Lucide-react components ---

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

// Custom Confirmation Dialog Component (replaces alert/confirm)
const ConfirmationDialog = ({ title, message, onConfirm, onCancel }: { title: string, message: string, onConfirm: () => void, onCancel: () => void }) => (
  <Dialog open={true} onOpenChange={onCancel}>
    <DialogContent className="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{message}</DialogDescription>
      </DialogHeader>
      <div className="flex justify-end gap-2 mt-4">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="destructive" onClick={onConfirm}>
          Delete
        </Button>
      </div>
    </DialogContent>
  </Dialog>
);

export default function ResourceManager() {
  const [resources, setResources] = useState<Resource[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingResource, setEditingResource] = useState<Resource | null>(null)
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState<number | null>(null);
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
      const response = await fetch("http://localhost:8080/elohim-lcsd-website/api/resources")
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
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
        ? `http://localhost:8080/elohim-lcsd-website/api/resources/${editingResource.id}`
        : "http://localhost:8080/elohim-lcsd-website/api/resources"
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
    try {
      const response = await fetch(`http://localhost:8080/elohim-lcsd-website/api/resources/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        fetchResources()
      }
    } catch (error) {
      console.error("Error deleting resource:", error)
    } finally {
      setShowDeleteConfirmation(null)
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

  const handleAddClick = () => {
    resetForm()
    setDialogOpen(true)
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
    <div className="container mx-auto py-8 px-4">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Resource Manager</h2>
            <p className="text-gray-600">Manage documents, reports, and downloadable resources</p>
          </div>
          <Button onClick={handleAddClick}>
            <Plus className="h-4 w-4 mr-2" />
            Upload Resource
          </Button>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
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
                      placeholder="Select category"
                    >
                      {categories.map((category) => (
                        <SelectItem key={category} value={category} onSelect={(value) => {
                          setFormData({ ...formData, category: value });
                          setDialogOpen(false); // Close dialog on select
                        }}>
                          {category}
                        </SelectItem>
                      ))}
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="file_type">File Type</Label>
                    <Select
                      value={formData.file_type}
                      onValueChange={(value) => setFormData({ ...formData, file_type: value })}
                      placeholder="Select file type"
                    >
                      <SelectItem value="application/pdf" onSelect={(value) => {
                          setFormData({ ...formData, file_type: value });
                          setDialogOpen(false);
                      }}>PDF</SelectItem>
                      <SelectItem value="application/msword" onSelect={(value) => {
                          setFormData({ ...formData, file_type: value });
                          setDialogOpen(false);
                      }}>Word Document</SelectItem>
                      <SelectItem value="application/vnd.ms-excel" onSelect={(value) => {
                          setFormData({ ...formData, file_type: value });
                          setDialogOpen(false);
                      }}>Excel</SelectItem>
                      <SelectItem value="application/vnd.ms-powerpoint" onSelect={(value) => {
                          setFormData({ ...formData, file_type: value });
                          setDialogOpen(false);
                      }}>PowerPoint</SelectItem>
                      <SelectItem value="text/plain" onSelect={(value) => {
                          setFormData({ ...formData, file_type: value });
                          setDialogOpen(false);
                      }}>Text File</SelectItem>
                      <SelectItem value="image/jpeg" onSelect={(value) => {
                          setFormData({ ...formData, file_type: value });
                          setDialogOpen(false);
                      }}>JPEG Image</SelectItem>
                      <SelectItem value="image/png" onSelect={(value) => {
                          setFormData({ ...formData, file_type: value });
                          setDialogOpen(false);
                      }}>PNG Image</SelectItem>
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

        {showDeleteConfirmation && (
          <ConfirmationDialog
            title="Delete Resource"
            message="Are you sure you want to delete this resource? This action cannot be undone."
            onConfirm={() => handleDelete(showDeleteConfirmation)}
            onCancel={() => setShowDeleteConfirmation(null)}
          />
        )}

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
                      <Button variant="ghost" size="sm" onClick={() => setShowDeleteConfirmation(resource.id)}>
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
    </div>
  )
}
