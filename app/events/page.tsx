'use client';

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, MapPin, Clock, Users, Search } from "lucide-react";

// The original imports for Header and Footer caused a compilation error.
// To fix this, we are defining simple placeholder components within this file.
// You can replace these with your actual components once the import issue is resolved.
const Header = () => (
  <header className="bg-white shadow-sm sticky top-0 z-50">
    <div className="container mx-auto px-4 py-4 flex justify-between items-center">
      <div className="text-xl font-bold text-gray-800">Elohim LCSD</div>
      <nav className="hidden md:flex space-x-6">
        <a href="#" className="text-gray-600 hover:text-green-600 transition-colors">Home</a>
        <a href="#" className="text-green-600 hover:text-green-600 transition-colors font-bold">Events</a>
        <a href="#" className="text-gray-600 hover:text-green-600 transition-colors">News</a>
        <a href="#" className="text-gray-600 hover:text-green-600 transition-colors">About Us</a>
        <a href="#" className="text-gray-600 hover:text-green-600 transition-colors">Contact</a>
      </nav>
      <Button className="md:hidden">Menu</Button>
    </div>
  </header>
);

const Footer = () => (
  <footer className="bg-gray-900 text-gray-400 py-12">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Elohim LCSD</h3>
          <p className="text-sm">Bringing the community together for a better future.</p>
        </div>
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-green-600">Home</a></li>
            <li><a href="#" className="hover:text-green-600">Events</a></li>
            <li><a href="#" className="hover:text-green-600">News</a></li>
            <li><a href="#" className="hover:text-green-600">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Social Media</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-green-600">Facebook</a></li>
            <li><a href="#" className="hover:text-green-600">Twitter</a></li>
            <li><a href="#" className="hover:text-green-600">Instagram</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Contact Info</h3>
          <p className="text-sm">123 Community Blvd, City, Country</p>
          <p className="text-sm">contact@elohimlcsd.org</p>
          <p className="text-sm">(123) 456-7890</p>
        </div>
      </div>
      <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm">
        &copy; 2023 Elohim LCSD. All rights reserved.
      </div>
    </div>
  </footer>
);

// Define the interface for an Event to ensure type safety
interface Event {
  id: number;
  title: string;
  description: string;
  event_date: string;
  location: string;
  image: string;
  created_at: string;
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // UseEffect hook to fetch events from the API when the component mounts
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch("http://localhost:8080/elohim-lcsd-website/api/events");
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Assuming the API returns a direct array of events, similar to your news page
        if (Array.isArray(data)) {
          setEvents(data);
        } else if (data && Array.isArray(data.events)) {
          // Fallback in case the API response is wrapped in an object
          setEvents(data.events);
        } else {
          console.error("Fetched data does not contain a valid array of events:", data);
          setEvents([]);
        }
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // UseEffect hook to filter events whenever the 'events' or 'searchTerm' state changes
  useEffect(() => {
    const filterAndSortEvents = () => {
      let filtered = events;
      
      if (searchTerm) {
        filtered = events.filter(
          (event) =>
            event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            event.location.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      // Sort events by date (newest first for upcoming, oldest for past)
      const sortedEvents = [...filtered].sort(
        (a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime()
      );
      
      setFilteredEvents(sortedEvents);
    };

    filterAndSortEvents();
  }, [events, searchTerm]);

  // Helper function to check if an event is in the future
  const isUpcoming = (eventDate: string) => {
    return new Date(eventDate) > new Date();
  };

  // Helper function to format the date and time
  const formatEventDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
  };

  const upcomingEvents = filteredEvents.filter((event) => isUpcoming(event.event_date));
  const pastEvents = filteredEvents.filter((event) => !isUpcoming(event.event_date)).sort(
    (a, b) => new Date(b.event_date).getTime() - new Date(a.event_date).getTime()
  ); // Sort past events from newest to oldest

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-green-700 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Events & Activities</h1>
            <p className="text-xl lg:text-2xl text-green-100 mb-8">
              Join us in our community events, workshops, and initiatives that bring people together for positive change
            </p>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-8 bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="h-4 w-4" />
              <span>{filteredEvents.length} events found</span>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 flex-grow">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Upcoming Events</h2>
            <p className="text-lg text-gray-600">
              Don't miss out on our upcoming events and opportunities to get involved
            </p>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-48 bg-gray-200"></div>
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
          ) : upcomingEvents.length === 0 ? (
            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No upcoming events</h3>
                <p className="text-gray-600">
                  Check back soon for new events and activities. Follow us on social media to stay updated!
                </p>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingEvents.map((event) => {
                const { date, time } = formatEventDate(event.event_date);
                return (
                  <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="h-48 bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center relative">
                      {event.image ? (
                        <img
                          src={event.image || "/placeholder.svg"}
                          alt={event.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-white text-center p-4">
                          <Calendar className="h-12 w-12 mx-auto mb-2" />
                          <p className="font-semibold">Event</p>
                        </div>
                      )}
                      <Badge className="absolute top-4 right-4 bg-green-600 text-white">Upcoming</Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                      <CardDescription className="line-clamp-3">{event.description}</CardDescription>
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
                      <div className="flex gap-2 mt-4">
                        <Button className="flex-1">
                          <Users className="h-4 w-4 mr-2" />
                          RSVP
                        </Button>
                        <Button variant="outline" className="flex-1 bg-transparent">
                          Learn More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Past Events</h2>
              <p className="text-lg text-gray-600">
                Take a look at our previous events and the impact we've made together
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pastEvents.map((event) => {
                const { date, time } = formatEventDate(event.event_date);
                return (
                  <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow opacity-90">
                    <div className="h-48 bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center relative">
                      {event.image ? (
                        <img
                          src={event.image || "/placeholder.svg"}
                          alt={event.title}
                          className="w-full h-full object-cover grayscale"
                        />
                      ) : (
                        <div className="text-white text-center p-4">
                          <Calendar className="h-12 w-12 mx-auto mb-2" />
                          <p className="font-semibold">Event</p>
                        </div>
                      )}
                      <Badge className="absolute top-4 right-4 bg-gray-600 text-white">Completed</Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                      <CardDescription className="line-clamp-3">{event.description}</CardDescription>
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
                      <Button variant="outline" className="w-full mt-4 bg-transparent">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
