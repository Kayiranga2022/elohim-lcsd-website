"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Heart } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Programs", href: "/programs" },
    { name: "Events", href: "/events" },
    { name: "News", href: "/news" },
    { name: "Gallery", href: "/gallery" },
    { name: "Resources", href: "/resources" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 lg:space-x-3">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LOGO%20LABEL%20ELOHIM%20LCSD.jpg-BWp58MSSJuAoFwLVjHdL05gbUrRKKa.jpeg"
              alt="ELOHIM-LCSD Logo"
              width={32}
              height={32}
              className="rounded-full lg:w-10 lg:h-10"
            />
            <div>
              <div className="font-bold text-sm lg:text-lg text-gray-900">ELOHIM-LCSD</div>
              <div className="text-xs text-gray-500 hidden sm:block">Sustainable Communities</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-green-600 font-medium transition-colors text-sm"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link href="/get-involved">
              <Button variant="outline" size="sm" className="text-sm bg-transparent">
                Get Involved
              </Button>
            </Link>
            <Link href="/donate">
              <Button size="sm" className="bg-green-600 hover:bg-green-700 text-sm">
                <Heart className="w-3 h-3 mr-1" />
                Donate
              </Button>
            </Link>
          </div>

          {/* Mobile CTA + Menu */}
          <div className="flex items-center space-x-2 lg:hidden">
            <Link href="/donate">
              <Button size="sm" className="bg-green-600 hover:bg-green-700 text-xs px-3">
                <Heart className="w-3 h-3 mr-1" />
                Donate
              </Button>
            </Link>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="p-2">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] sm:w-[350px]">
                <div className="flex flex-col h-full">
                  {/* Mobile Header */}
                  <div className="flex items-center justify-between py-4 border-b">
                    <div className="flex items-center space-x-2">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LOGO%20LABEL%20ELOHIM%20LCSD.jpg-BWp58MSSJuAoFwLVjHdL05gbUrRKKa.jpeg"
                        alt="ELOHIM-LCSD Logo"
                        width={28}
                        height={28}
                        className="rounded-full"
                      />
                      <span className="font-bold text-gray-900 text-sm">ELOHIM-LCSD</span>
                    </div>
                  </div>

                  {/* Mobile Navigation */}
                  <nav className="flex-1 py-6">
                    <div className="space-y-1">
                      {navigation.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="block text-gray-700 hover:text-green-600 hover:bg-gray-50 font-medium py-3 px-3 rounded-md transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </nav>

                  {/* Mobile CTA Buttons */}
                  <div className="border-t pt-6 space-y-3">
                    <Link href="/get-involved" onClick={() => setIsOpen(false)}>
                      <Button variant="outline" className="w-full bg-transparent">
                        Get Involved
                      </Button>
                    </Link>
                    <Link href="/donate" onClick={() => setIsOpen(false)}>
                      <Button className="w-full bg-green-600 hover:bg-green-700">
                        <Heart className="w-4 h-4 mr-2" />
                        Donate Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
