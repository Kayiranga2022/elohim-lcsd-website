"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Home, FolderOpen, Calendar, FileText, ImageIcon, Download, Users, Settings, LogOut } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import NextImage from "next/image"

interface AdminLayoutProps {
  children: React.ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [user, setUser] = useState<any>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("admin_user")
    if (userData) {
      setUser(JSON.parse(userData))
    } else {
      router.push("/admin")
    }
  }, [router])

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:8080/auth/logout", {
        method: "POST",
      })
      localStorage.removeItem("admin_user")
      router.push("/admin")
    } catch (error) {
      console.error("Logout error:", error)
    }
  }

  const navigation = [
    { name: "Dashboard", href: "/admin/dashboard", icon: Home },
    { name: "Projects", href: "/admin/projects", icon: FolderOpen },
    { name: "Events", href: "/admin/events", icon: Calendar },
    { name: "News", href: "/admin/news", icon: FileText },
    { name: "Gallery", href: "/admin/gallery", icon: ImageIcon },
    { name: "Resources", href: "/admin/resources", icon: Download },
    { name: "Volunteers", href: "/admin/volunteers", icon: Users },
    { name: "Settings", href: "/admin/settings", icon: Settings },
  ]

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex min-h-0 flex-1 flex-col bg-white border-r border-gray-200">
          <div className="flex flex-1 flex-col pt-5 pb-4 overflow-y-auto">
            <div className="flex items-center flex-shrink-0 px-4">
              <NextImage
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LOGO%20LABEL%20ELOHIM%20LCSD.jpg-BWp58MSSJuAoFwLVjHdL05gbUrRKKa.jpeg"
                alt="ELOHIM-LCSD Logo"
                width={32}
                height={32}
                className="rounded-full"
              />
              <div className="ml-3">
                <div className="text-sm font-medium text-gray-900">ELOHIM-LCSD</div>
                <div className="text-xs text-gray-500">Admin Panel</div>
              </div>
            </div>
            <nav className="mt-5 flex-1 px-2 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium rounded-md"
                  >
                    <Icon className="text-gray-400 group-hover:text-gray-500 mr-3 flex-shrink-0 h-5 w-5" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>
          </div>
          <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
                  <span className="text-sm font-medium text-white">{user.username?.charAt(0).toUpperCase()}</span>
                </div>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700">{user.username}</p>
                <p className="text-xs text-gray-500">{user.role}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="ml-auto">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetTrigger asChild className="lg:hidden">
          <Button variant="ghost" size="sm" className="fixed top-4 left-4 z-50">
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64">
          <div className="flex items-center mb-6">
            <NextImage
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LOGO%20LABEL%20ELOHIM%20LCSD.jpg-BWp58MSSJuAoFwLVjHdL05gbUrRKKa.jpeg"
              alt="ELOHIM-LCSD Logo"
              width={32}
              height={32}
              className="rounded-full"
            />
            <div className="ml-3">
              <div className="text-sm font-medium text-gray-900">ELOHIM-LCSD</div>
              <div className="text-xs text-gray-500">Admin Panel</div>
            </div>
          </div>
          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-sm font-medium rounded-md"
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className="text-gray-400 group-hover:text-gray-500 mr-3 flex-shrink-0 h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="lg:pl-64 flex flex-col flex-1">
        <main className="flex-1">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
          </div>
        </main>
      </div>
    </div>
  )
}
