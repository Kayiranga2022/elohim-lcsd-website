"use client";

import React, { useState, useEffect } from "react";

// Define TypeScript interfaces for better type checking
interface ButtonProps {
  children: React.ReactNode;
  onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: "default" | "outline" | "ghost" | "destructive";
  className?: string;
  size?: "sm" | "md";
  type?: "button" | "submit" | "reset";
}

interface InputProps {
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
  id?: string;
}

interface TextareaProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  rows?: number;
  className?: string;
  id?: string;
}

interface LabelProps {
  children: React.ReactNode;
  htmlFor?: string;
}

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

interface IconProps {
  className?: string;
}

interface Event {
  id: number;
  title: string;
  description: string;
  event_date: string;
  location: string;
  image: string;
  created_at: string;
}

// Mocking shadcn/ui components for a self-contained example
const Button: React.FC<ButtonProps> = ({ children, onClick, variant = "default", className = "", size = "md", type = "button" }) => (
  <button
    onClick={onClick}
    type={type}
    className={`p-2 rounded-md transition-colors font-medium ${
      size === "sm" ? "text-sm p-1.5" : "text-base p-2"
    } ${
      variant === "outline" ? "border border-gray-300 text-gray-700 hover:bg-gray-100" :
      variant === "ghost" ? "text-gray-500 hover:bg-gray-100" :
      variant === "destructive" ? "bg-red-500 text-white hover:bg-red-600" :
      "bg-blue-600 text-white hover:bg-blue-700"
    } ${className}`}
  >
    {children}
  </button>
);

const Input: React.FC<InputProps> = ({ type = "text", value, onChange, placeholder, className = "", id }) => (
  <input
    type={type}
    id={id}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className={`w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
  />
);

const Textarea: React.FC<TextareaProps> = ({ value, onChange, placeholder, rows = 4, className = "", id }) => (
  <textarea
    id={id}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    rows={rows}
    className={`w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
  ></textarea>
);

const Label: React.FC<LabelProps> = ({ children, htmlFor }) => (
  <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700">
    {children}
  </label>
);

const Card: React.FC<CardProps> = ({ children, className = "" }) => (
  <div className={`bg-white rounded-lg shadow-md overflow-hidden ${className}`}>
    {children}
  </div>
);

const CardHeader: React.FC<CardProps> = ({ children }) => <div className="p-4">{children}</div>;
const CardContent: React.FC<CardProps> = ({ children }) => <div className="p-4 pt-0">{children}</div>;
const CardTitle: React.FC<CardProps> = ({ children }) => <h3 className="text-lg font-semibold">{children}</h3>;
const CardDescription: React.FC<CardProps> = ({ children }) => <p className="text-sm text-gray-500">{children}</p>;
const Badge: React.FC<CardProps> = ({ children, className = "" }) => (
  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>
    {children}
  </span>
);

// Mocking a Dialog component for a self-contained example
const Dialog: React.FC<DialogProps> = ({ open, onOpenChange, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => onOpenChange(false)}>
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-end">
          <button onClick={() => onOpenChange(false)} className="text-gray-400 hover:text-gray-600">&times;</button>
        </div>
        {children}
      </div>
    </div>
  );
};

const DialogTrigger: React.FC<CardProps> = ({ children }) => children;
const DialogContent: React.FC<CardProps> = ({ children }) => children;
const DialogHeader: React.FC<CardProps> = ({ children }) => <div className="mb-4">{children}</div>;
const DialogTitle: React.FC<CardProps> = ({ children }) => <h2 className="text-xl font-bold">{children}</h2>;
const DialogDescription: React.FC<CardProps> = ({ children }) => <p className="text-gray-600">{children}</p>;
const DialogFooter: React.FC<CardProps> = ({ children }) => <div className="mt-4 flex justify-end space-x-2">{children}</div>;


// Mocking lucide-react icons
const Calendar: React.FC<IconProps> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
const MapPin: React.FC<IconProps> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
const Clock: React.FC<IconProps> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const Users: React.FC<IconProps> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const Search: React.FC<IconProps> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
const Plus: React.FC<IconProps> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const Edit: React.FC<IconProps> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;
const Trash2: React.FC<IconProps> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>;
const Download: React.FC<IconProps> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;

// Mock data to replace the API call
const MOCK_EVENTS: Event[] = [
  {
    id: 1,
    title: "Community Cleanup Day",
    description: "Join us in making our neighborhood a cleaner, greener place! We will provide all the necessary tools and gloves. Families and individuals of all ages are welcome.",
    event_date: "2025-10-26T10:00",
    location: "Central Park",
    image: "https://placehold.co/600x400/86efac/ffffff?text=Cleanup+Day",
    created_at: "2024-08-01T10:00:00Z",
  },
  {
    id: 2,
    title: "Annual Charity Run",
    description: "Participate in our annual 5k charity run to raise funds for local schools. Whether you're a seasoned runner or just starting, this is a great way to support our community.",
    event_date: "2025-11-15T08:30",
    location: "City Stadium",
    image: "https://placehold.co/600x400/93c5fd/ffffff?text=Charity+Run",
    created_at: "2024-08-01T10:00:00Z",
  },
  {
    id: 3,
    title: "Tech Workshop for Kids",
    description: "An engaging and interactive workshop designed to introduce children to the basics of coding and robotics. No prior experience is needed, just a curious mind!",
    event_date: "2025-01-20T14:00",
    location: "Community Library",
    image: "https://placehold.co/600x400/fde047/000000?text=Tech+Workshop",
    created_at: "2024-08-01T10:00:00Z",
  },
  {
    id: 4,
    title: "Summer BBQ",
    description: "A fun and casual gathering for all community members to enjoy food, games, and great company. Bring a dish to share and your best stories!",
    event_date: "2024-07-15T12:00",
    location: "Oakwood Park",
    image: "https://placehold.co/600x400/fcd34d/000000?text=Summer+BBQ",
    created_at: "2024-08-01T10:00:00Z",
  },
  {
    id: 5,
    title: "Spring Fair",
    description: "Our annual Spring Fair with local vendors, food trucks, and live music. A perfect day out for the whole family.",
    event_date: "2024-05-10T09:00",
    location: "Town Square",
    image: "https://placehold.co/600x400/6ee7b7/000000?text=Spring+Fair",
    created_at: "2024-08-01T10:00:00Z",
  },
];

interface EventCardProps {
  event: Event;
  isUpcoming: boolean;
  onEdit: (event: Event) => void;
  onDelete: (id: number) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, isUpcoming, onEdit, onDelete }) => {
  const { date, time } = formatEventDate(event.event_date);
  const eventImageUrl = event.image || "https://placehold.co/600x400/E5E7EB/4B5563?text=Event+Image";

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div
        className={`h-48 flex items-center justify-center relative ${
          isUpcoming ? "bg-gradient-to-br from-green-400 to-blue-500" : "bg-gradient-to-br from-gray-400 to-gray-600"
        }`}
      >
        <img
          src={eventImageUrl}
          alt={event.title}
          className={`w-full h-full object-cover ${!isUpcoming && "grayscale"}`}
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co/600x400/E5E7EB/4B5563?text=Image+Not+Found";
          }}
        />
        <Badge className={`absolute top-4 right-4 ${isUpcoming ? "bg-green-600" : "bg-gray-600"} text-white`}>
          {isUpcoming ? "Upcoming" : "Completed"}
        </Badge>
      </div>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <CardTitle>{event.title}</CardTitle>
            <CardDescription className="line-clamp-3">{event.description}</CardDescription>
          </div>
          <div className="flex space-x-1">
            <Button variant="ghost" size="sm" onClick={() => {/* Mock export RSVPs */}}>
              <Download />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => onEdit(event)}>
              <Edit />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => onDelete(event.id)}>
              <Trash2 />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="h-4 w-4 text-gray-400" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="h-4 w-4 text-gray-400" />
            <span>{time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="h-4 w-4 text-gray-400" />
            <span>{event.location}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const formatEventDate = (dateString: string) => {
  const date = new Date(dateString);
  return {
    date: date.toLocaleDateString(),
    time: date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };
};

const isUpcoming = (eventDate: string) => {
  return new Date(eventDate) > new Date();
};

export default function App() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [eventToDelete, setEventToDelete] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    event_date: "",
    location: "",
    image: "",
  });

  // Effect to simulate fetching data on component mount
  useEffect(() => {
    // Simulate API call with a delay
    const timer = setTimeout(() => {
      setEvents(MOCK_EVENTS);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Filter and sort events based on search term
  const sortedEvents = [...events].sort((a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime());

  const handleEdit = (event: Event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      event_date: event.event_date.slice(0, 16),
      location: event.location,
      image: event.image,
    });
    setDialogOpen(true);
  };

  const handleDeleteClick = (id: number) => {
    setEventToDelete(id);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    setEvents(events.filter(event => event.id !== eventToDelete));
    setShowDeleteDialog(false);
    setEventToDelete(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEvent) {
      // Update existing event
      setEvents(events.map(event =>
        event.id === editingEvent.id ? { ...event, ...formData, created_at: new Date().toISOString() } : event
      ));
    } else {
      // Add new event
      const newEvent = {
        ...formData,
        id: events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1,
        created_at: new Date().toISOString(),
      };
      setEvents([...events, newEvent]);
    }
    setDialogOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setEditingEvent(null);
    setFormData({
      title: "",
      description: "",
      event_date: "",
      location: "",
      image: "",
    });
  };

  return (
    <div className="font-sans antialiased bg-gray-100 min-h-screen text-gray-800">
      {/* Admin Events Manager */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Events Manager</h2>
            <p className="text-gray-600">Manage upcoming and past events</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger>
              <Button onClick={() => { setDialogOpen(true); resetForm(); }}>
                <Plus className="h-4 w-4 mr-2" />
                Add News
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingEvent ? "Edit Event" : "Add New Event"}</DialogTitle>
                <DialogDescription>
                  {editingEvent ? "Update event information" : "Create a new event for your organization"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Event Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="event_date">Event Date & Time</Label>
                    <Input
                      id="event_date"
                      type="datetime-local"
                      value={formData.event_date}
                      onChange={(e) => setFormData({ ...formData, event_date: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="image">Event Banner URL</Label>
                  <Input
                    id="image"
                    type="url"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://example.com/banner.jpg"
                  />
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => {setDialogOpen(false); resetForm();}}>
                    Cancel
                  </Button>
                  <Button type="submit">{editingEvent ? "Update Event" : "Create Event"}</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sortedEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isUpcoming={isUpcoming(event.event_date)}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
              />
            ))}
          </div>
        )}

        {/* Delete Confirmation Dialog */}
        <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Are you absolutely sure?</DialogTitle>
              <DialogDescription>
                This action cannot be undone. This will permanently delete the event from your records.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={confirmDelete}>
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
