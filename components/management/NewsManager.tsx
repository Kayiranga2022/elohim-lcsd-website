// This file is a self-contained React application for a News Manager dashboard.
// It simulates a real-world API connection with error handling for network and authentication issues.

import React, { useState, useEffect } from "react";

// Mock data for the news articles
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

const initialArticles: NewsArticle[] = [
  {
    id: 1,
    title: "New Study Reveals Benefits of Daily Meditation",
    content: "A recent study published in the Journal of Mindfulness shows that daily meditation for just 10 minutes can significantly reduce stress and improve focus. Researchers followed a group of 500 participants over six months, noting marked improvements in their self-reported well-being.",
    excerpt: "Daily meditation for just 10 minutes can significantly reduce stress and improve focus.",
    image: "https://images.unsplash.com/photo-1544419951-8933b497e88b?q=80&w=2940&auto=format&fit=crop",
    author: "Jane Doe",
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Innovations in Renewable Energy",
    content: "The renewable energy sector is experiencing unprecedented growth, with new technologies making solar and wind power more efficient and affordable than ever. This shift is crucial for combating climate change and moving towards a sustainable future.",
    excerpt: "New technologies are making solar and wind power more efficient and affordable, driving unprecedented growth.",
    image: "https://images.unsplash.com/photo-1579762590297-c8172c72b53d?q=80&w=2940&auto=format&fit=crop",
    author: "John Smith",
    published_at: new Date(Date.now() - 86400000).toISOString(),
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 3,
    title: "Upcoming Community Garden Project Launch",
    content: "The local community is invited to the grand opening of the new community garden next Saturday. Volunteers will be on hand to help with planting and give tours. This initiative aims to promote healthy eating and neighborhood engagement.",
    excerpt: "Join us next Saturday for the grand opening of the new community garden project.",
    image: "https://images.unsplash.com/photo-1589139886361-ec2c5f1066fe?q=80&w=2942&auto=format&fit=crop",
    author: "Community Team",
    published_at: new Date(Date.now() + 86400000).toISOString(), // Scheduled for tomorrow
    created_at: new Date(Date.now() - 172800000).toISOString(),
  },
];

// Mock authentication and API endpoint
const getMockAuthToken = () => "mock-jwt-token-12345";
const API_URL = "https://mockapi.dev/api/news";

// Mock API to simulate backend interactions with fetch calls
const newsApi = (() => {
  let articles = [...initialArticles];
  let nextId = articles.length > 0 ? Math.max(...articles.map(a => a.id)) + 1 : 1;

  const mockFetch = async (url: string, options: RequestInit = {}): Promise<Response> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Simulate authentication check
    const headers = options.headers as { Authorization?: string };
    if (!headers?.Authorization || !headers.Authorization.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "No JWT token found." }), { status: 401 });
    }

    const { method = 'GET' } = options;
    const urlPath = new URL(url).pathname;

    // Simulate different API endpoints and their responses
    if (urlPath.includes("news")) {
      if (method === 'GET') {
        return new Response(JSON.stringify(articles), { status: 200 });
      }
      if (method === 'POST') {
        const newArticleData = JSON.parse(options.body as string) as Omit<NewsArticle, "id" | "created_at">;
        const newArticle = { ...newArticleData, id: nextId++, created_at: new Date().toISOString() };
        articles.push(newArticle);
        return new Response(JSON.stringify(newArticle), { status: 201 });
      }
      // Simulate a PUT or DELETE for a specific article
      if (urlPath.match(/\/news\/\d+/)) {
        const id = parseInt(urlPath.split('/').pop() || '', 10);
        const index = articles.findIndex(a => a.id === id);

        if (index === -1) {
          return new Response(JSON.stringify({ error: "Article not found" }), { status: 404 });
        }

        if (method === 'PUT') {
          const updatedFields = JSON.parse(options.body as string);
          articles[index] = { ...articles[index], ...updatedFields };
          return new Response(JSON.stringify(articles[index]), { status: 200 });
        }
        if (method === 'DELETE') {
          articles = articles.filter(a => a.id !== id);
          return new Response(null, { status: 204 });
        }
      }
    }

    // Default response for unhandled endpoints
    return new Response(JSON.stringify({ error: "Endpoint not found" }), { status: 404 });
  };

  const getNews = async () => {
    try {
      const response = await mockFetch(API_URL, {
        headers: {
          'Authorization': `Bearer ${getMockAuthToken()}`
        }
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Error fetching news:", error);
      throw error;
    }
  };

  const addNews = async (newArticle: Omit<NewsArticle, "id" | "created_at">) => {
    try {
      const response = await mockFetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getMockAuthToken()}`
        },
        body: JSON.stringify(newArticle),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Error adding news:", error);
      throw error;
    }
  };

  const updateNews = async (id: number, updatedFields: Partial<NewsArticle>) => {
    try {
      const response = await mockFetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getMockAuthToken()}`
        },
        body: JSON.stringify(updatedFields),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Error updating news:", error);
      throw error;
    }
  };

  const deleteNews = async (id: number) => {
    try {
      const response = await mockFetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${getMockAuthToken()}`
        }
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.status === 204;
    } catch (error) {
      console.error("Error deleting news:", error);
      throw error;
    }
  };

  return { getNews, addNews, updateNews, deleteNews };
})();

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

interface DialogTriggerProps {
  children: React.ReactElement;
  asChild?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "secondary";
  className?: string;
}

interface IconProps {
  className?: string;
}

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
const DialogTrigger = ({ children, asChild, onClick }: DialogTriggerProps) => {
  const child = React.Children.only(children);
  const newProps = { onClick: onClick };
  return React.cloneElement(child, newProps);
};
const DialogContent = ({ children, className = "" }: ComponentProps) => (
  <div className={`fixed z-50 p-6 bg-white rounded-lg shadow-lg max-w-lg w-full transition-all duration-300 transform scale-95 ${className}`}>
    {children}
  </div>
);
const DialogHeader = ({ children, className = "" }: ComponentProps) => <div className={`flex flex-col space-y-1.5 text-center sm:text-left ${className}`}>{children}</div>;
const DialogTitle = ({ children, className = "" }: ComponentProps) => <h3 className={`text-lg font-semibold leading-none tracking-tight ${className}`}>{children}</h3>;
const DialogDescription = ({ children, className = "" }: ComponentProps) => <p className={`text-sm text-gray-500 ${className}`}>{children}</p>;
const Badge = ({ children, variant = "default", className = "" }: BadgeProps) => {
  const variants = {
    default: "bg-gray-900 text-gray-50 hover:bg-gray-900/80",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-100/80",
  };
  return (
    <div className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-gray-950 focus:ring-offset-2 ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
};
const Plus = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14M12 5v14"/></svg>;
const Edit = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;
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

  // Function to fetch articles from the mock API
  const fetchArticles = async () => {
    setLoading(true);
    try {
      const data = await newsApi.getNews();
      setArticles(data);
    } catch (error) {
      // Catch specific errors here to handle them gracefully
      console.error("Failed to fetch articles:", error);
      // For example, if we get a 401 error, we might redirect to a login page.
    } finally {
      setLoading(false);
    }
  };

  // Handle form submission for new articles or updates
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingArticle) {
        await newsApi.updateNews(editingArticle.id, formData);
      } else {
        await newsApi.addNews(formData);
      }
      fetchArticles();
      setDialogOpen(false);
      resetForm();
    } catch (error) {
      console.error("Error saving article:", error);
    }
  };

  // Handle article deletion
  const handleDelete = async (id: number) => {
    try {
      await newsApi.deleteNews(id);
      fetchArticles();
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
      published_at: new Date(article.published_at).toISOString().slice(0, 16), // Format for datetime-local input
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
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">News & Blog Manager</h2>
          <p className="text-gray-600">Create and manage news articles and blog posts</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild onClick={resetForm}>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Article
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingArticle ? "Edit Article" : "Add New Article"}</DialogTitle>
              <DialogDescription>
                {editingArticle ? "Update article information" : "Create a new news article or blog post"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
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
                  <Label htmlFor="author">Author</Label>
                  <Input
                    id="author"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    required
                  />
                </div>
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
                <CardDescription className="flex items-center space-x-2">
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
