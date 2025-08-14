import React, { useState, useEffect } from "react";

// The base URL for your API endpoints.
const API_BASE_URL = "http://localhost:8080/elohim-lcsd-website/api/news";

// Define TypeScript interfaces for better type checking
interface NewsArticle {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  image: string;
  author: string;
  published_at: string;
  created_at: string;
}

// Mock Shadcn/UI and Lucide-react components for a self-contained app with TypeScript types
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
  value: string;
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

interface DialogProps {
  children: React.ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface SelectProps {
  children: React.ReactNode;
  value: string;
  onValueChange: (value: string) => void;
}

interface SelectTriggerProps {
  children: React.ReactNode;
  className?: string;
}

interface SelectContentProps {
  children: React.ReactNode;
}

interface SelectItemProps {
  value: string;
  children: React.ReactNode;
}

interface IconProps {
  className?: string;
}


// MOCK COMPONENTS
// These components are mocked to make the code self-contained and runnable.
const Card = ({ children, className = "" }: ComponentProps) => <div className={`bg-white border rounded-xl shadow-sm ${className}`}>{children}</div>;
const CardHeader = ({ children, className = "" }: ComponentProps) => <div className={`p-6 pb-2 ${className}`}>{children}</div>;
const CardContent = ({ children, className = "" }: ComponentProps) => <div className={`p-6 pt-0 ${className}`}>{children}</div>;
const CardTitle = ({ children, className = "" }: ComponentProps) => <h3 className={`text-xl font-semibold leading-none tracking-tight ${className}`}>{children}</h3>;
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
const Select = ({ children, value, onValueChange }: SelectProps) => (
    <div className="relative">
        <select value={value} onChange={(e) => onValueChange(e.target.value)} className="flex h-9 w-full rounded-md border border-gray-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-950 disabled:cursor-not-allowed disabled:opacity-50">
            {children}
        </select>
    </div>
);
const SelectTrigger = ({ children, className = "" }: SelectTriggerProps) => (
    <div className={`flex h-9 w-full items-center justify-between rounded-md border border-gray-200 bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-950 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}>
      {children}
    </div>
);
const SelectValue = ({ children }: { children: React.ReactNode }) => <span>{children}</span>;
const SelectContent = ({ children }: SelectContentProps) => <div className="absolute z-50 mt-1 w-full rounded-md border bg-white shadow-lg">{children}</div>;
const SelectItem = ({ value, children }: SelectItemProps) => <option value={value}>{children}</option>;
const Plus = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14M12 5v14"/></svg>;
const Edit = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;
const Trash2 = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>;
const Calendar = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>;
const User = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;


// Main NewsManager component with all dashboard logic
function NewsManager() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState<number | null>(null);

  // State to manage the form data for adding/editing articles
  const [formData, setFormData] = useState<Omit<NewsArticle, "id" | "created_at">>({
    title: "",
    content: "",
    excerpt: "",
    image: "",
    author: "",
    published_at: "",
  });

  // Fetch articles on component mount
  useEffect(() => {
    fetchArticles();
  }, []);

  // Function to fetch articles from the server
  const fetchArticles = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setArticles(data);
    } catch (error) {
      console.error("Failed to fetch articles:", error);
    } finally {
      setLoading(false);
    }
  };

  // Handle form submission for new articles or updates
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prepare data for the API call, converting the datetime-local string to ISO format
    const payload = {
      ...formData,
      published_at: new Date(formData.published_at).toISOString(),
    };

    try {
      if (editingArticle) {
        // Update existing article
        const response = await fetch(`${API_BASE_URL}/${editingArticle.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!response.ok) throw new Error("Failed to update article.");
      } else {
        // Add new article
        const response = await fetch(API_BASE_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!response.ok) throw new Error("Failed to add article.");
      }
      fetchArticles(); // Re-fetch articles to show the updated list
      setDialogOpen(false);
      resetForm();
    } catch (error) {
      console.error("Error saving article:", error);
    }
  };

  // Handle article deletion
  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error("Failed to delete article.");
      fetchArticles(); // Re-fetch articles to show the updated list
    } catch (error) {
      console.error("Error deleting article:", error);
    } finally {
      setShowDeleteConfirmation(null);
    }
  };

  // Handle setting up the form for editing an existing article
  const handleEdit = (article: NewsArticle) => {
    setEditingArticle(article);
    setFormData({
      title: article.title,
      content: article.content,
      excerpt: article.excerpt,
      image: article.image,
      author: article.author,
      // Format ISO string for datetime-local input
      published_at: article.published_at ? new Date(article.published_at).toISOString().slice(0, 16) : "",
    });
    setDialogOpen(true);
  };

  // Reset the form to its initial empty state
  const resetForm = () => {
    setEditingArticle(null);
    setFormData({
      title: "",
      content: "",
      excerpt: "",
      image: "",
      author: "",
      published_at: "",
    });
  };

  // Function to handle the button click and open the dialog
  const handleAddClick = () => {
    resetForm();
    setDialogOpen(true);
  };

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

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">News & Blog Manager</h2>
          <p className="text-gray-600">Create and manage news articles and blog posts</p>
        </div>
        
        {/* The Add Article button is now outside the DialogTrigger */}
        <Button onClick={handleAddClick}>
          <Plus className="h-4 w-4 mr-2" />
          Add Article
        </Button>
        
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingArticle ? "Edit Article" : "Add New Article"}</DialogTitle>
              <DialogDescription>
                {editingArticle ? "Update article information" : "Create a new news article or blog post"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Article Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="author">Author</Label>
                  <Input
                    id="author"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="excerpt">Excerpt</Label>
                <Textarea
                  id="excerpt"
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  rows={2}
                  placeholder="Brief summary of the article"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={10}
                  placeholder="Full article content"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="published_at">Publish Date & Time</Label>
                  <Input
                    id="published_at"
                    type="datetime-local"
                    value={formData.published_at}
                    onChange={(e) => setFormData({ ...formData, published_at: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="image">Cover Image URL</Label>
                  <Input
                    id="image"
                    type="url"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://example.com/cover-image.jpg"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">{editingArticle ? "Update Article" : "Publish Article"}</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {showDeleteConfirmation && (
        <ConfirmationDialog
          title="Delete Article"
          message="Are you sure you want to delete this article? This action cannot be undone."
          onConfirm={() => handleDelete(showDeleteConfirmation)}
          onCancel={() => setShowDeleteConfirmation(null)}
        />
      )}

      {loading ? (
        <div className="flex justify-center items-center h-64 text-gray-500">
          <p>Loading articles...</p>
        </div>
      ) : articles.length === 0 ? (
        <div className="flex justify-center items-center h-64 text-gray-500">
          <p>No articles found. Add a new one to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Card key={article.id}>
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-48 object-cover rounded-t-xl"
                onError={(e) => {
                  e.currentTarget.src = "https://placehold.co/600x400/E5E7EB/4B5563?text=Image+Not+Found";
                }}
              />
              <CardHeader>
                <CardTitle>{article.title}</CardTitle>
                <CardDescription className="flex flex-wrap items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>{article.author}</span>
                  <span className="text-gray-400">•</span>
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(article.published_at).toLocaleDateString()}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleEdit(article)}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => setShowDeleteConfirmation(article.id)}>
                    <Trash2 className="h-3 w-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// Main App component for rendering
export default function App() {
  return (
    <div className="bg-gray-50 min-h-screen p-8 font-sans">
      <script src="https://cdn.tailwindcss.com"></script>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
          body {
              font-family: 'Inter', sans-serif;
          }
          .container {
              max-width: 1200px;
          }
        `}
      </style>
      <NewsManager />
    </div>
  );
}
