"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Users, Target, Globe, Heart, Calendar, MapPin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Header from "@/components/management/Header"
import Footer from "@/components/management/Footer"

interface Project {
  id: number
  title: string
  description: string
  category: string
  location: string
  donor: string
  status: string
}

interface Event {
  id: number
  title: string
  description: string
  event_date: string
  location: string
}

export default function HomePage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, eventsRes] = await Promise.all([
          // Corrected URLs to include 'elohim-lcsd-website/api/server.php' in the path
          fetch("http://localhost:8080/elohim-lcsd-website/api/server.php/projects"),
          fetch("http://localhost:8080/elohim-lcsd-website/api/server.php/events"),
        ])

        const projectsData = await projectsRes.json()
        const eventsData = await eventsRes.json()

        setProjects(projectsData.slice(0, 3))
        setEvents(eventsData.slice(0, 2))
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-green-700 to-blue-800 text-white py-20 lg:py-32">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                  NGO Registration N°742/RGB/NGO/LP/04/2021
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Towards More Inclusive and Sustainable Communities
                </h1>
                <p className="text-xl lg:text-2xl text-green-100">
                  Excellence in Leading, Organizing with Humanity, Integrity, and Mandate to Link up Communities for
                  Sustainable Development
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-white text-green-700 hover:bg-green-50 font-semibold">
                  Donate Now
                  <Heart className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-green-700 bg-transparent"
                >
                  Partner with Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LOGO%20LABEL%20ELOHIM%20LCSD.jpg-BWp58MSSJuAoFwLVjHdL05gbUrRKKa.jpeg"
                  alt="ELOHIM-LCSD Logo"
                  width={400}
                  height={400}
                  className="w-full h-auto rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Counters */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">500+</div>
              <div className="text-gray-600">Communities Reached</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">25+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">1000+</div>
              <div className="text-gray-600">Lives Impacted</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-gray-600">Partner Organizations</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  ELOHIM-LCSD is a non-governmental organization registered in Rwanda as a local NGO and in the Central
                  African Republic as an international NGO. Our mission is to carry out high-impact projects conceived
                  and designed with local partners, involving community empowerment, impact measurement, technical
                  capacity building, local research, advisory services and advocacy.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Acting locally to advance national and global strategies for socio-economic development. We empower
                  mostly women, girls and vulnerable populations to own their development and improve their quality of
                  life.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Card className="p-6 text-center border-green-200">
                <Users className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900 mb-2">Community Empowerment</h4>
                <p className="text-sm text-gray-600">Strengthening local communities with tools and skills</p>
              </Card>
              <Card className="p-6 text-center border-blue-200">
                <Target className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900 mb-2">Impact Measurement</h4>
                <p className="text-sm text-gray-600">Monitoring and evaluating development project impacts</p>
              </Card>
              <Card className="p-6 text-center border-green-200">
                <Globe className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900 mb-2">Sustainable Development</h4>
                <p className="text-sm text-gray-600">Contributing to advancing sustainable development locally</p>
              </Card>
              <Card className="p-6 text-center border-blue-200">
                <Heart className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900 mb-2">Advocacy</h4>
                <p className="text-sm text-gray-600">Empowering communities with effective advocacy tools</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our impactful projects that are making a difference in communities across Rwanda and Central
              African Republic.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="h-48 bg-gray-200 animate-pulse"></div>
                    <CardContent className="p-6">
                      <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded animate-pulse mb-4 w-3/4"></div>
                      <div className="h-20 bg-gray-200 rounded animate-pulse"></div>
                    </CardContent>
                  </Card>
                ))
              : projects.map((project) => (
                  <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="h-48 bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                      <div className="text-white text-center p-4">
                        <h4 className="font-bold text-lg">{project.category}</h4>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={project.status === "completed" ? "default" : "secondary"}>
                          {project.status}
                        </Badge>
                        <span className="text-sm text-gray-500">{project.location}</span>
                      </div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900">{project.title}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{project.description}</p>
                      <div className="text-sm text-gray-500 mb-4">
                        <strong>Donor:</strong> {project.donor}
                      </div>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/programs">
                View All Projects
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Upcoming Events</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join us in our upcoming events and be part of the change in building sustainable communities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {loading
              ? Array.from({ length: 2 }).map((_, i) => (
                  <Card key={i} className="p-6">
                    <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                    <div className="h-6 bg-gray-200 rounded animate-pulse mb-4"></div>
                    <div className="h-16 bg-gray-200 rounded animate-pulse"></div>
                  </Card>
                ))
              : events.map((event) => (
                  <Card key={event.id} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="bg-green-100 p-3 rounded-lg">
                        <Calendar className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-2 text-gray-900">{event.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                          <span>{new Date(event.event_date).toLocaleDateString()}</span>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {event.location}
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm mb-4">{event.description}</p>
                        <Button size="sm" variant="outline">
                          Learn More
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/events">
                View All Events
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Join Us in Building Sustainable Communities</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-green-100">
            Your support can make a real difference in empowering communities and creating lasting change. Together, we
            can build a more inclusive and sustainable future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-green-700 hover:bg-green-50">
              Make a Donation
              <Heart className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-green-700 bg-transparent"
            >
              Become a Volunteer
              <Users className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
