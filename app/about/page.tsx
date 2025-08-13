"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Target, Globe, Heart, Award, Lightbulb } from "lucide-react"
import Image from "next/image"
import Header from "@/components/management/Header"
import Footer from "@/components/management/Footer"

export default function AboutPage() {
  const coreValues = [
    {
      letter: "E",
      word: "Excellence",
      description: "Striving for the highest standards in all our work and initiatives",
      icon: Award,
    },
    {
      letter: "L",
      word: "Leadership",
      description: "Leading by example and empowering others to become leaders",
      icon: Users,
    },
    {
      letter: "O",
      word: "Organization",
      description: "Systematic and structured approach to community development",
      icon: Target,
    },
    {
      letter: "H",
      word: "Humanity",
      description: "Putting human dignity and compassion at the center of our work",
      icon: Heart,
    },
    {
      letter: "I",
      word: "Integrity",
      description: "Maintaining honesty, transparency, and ethical standards",
      icon: Globe,
    },
    {
      letter: "M",
      word: "Mandate",
      description: "Quality delivery and commitment to our mission and stakeholders",
      icon: Lightbulb,
    },
  ]

  const objectives = [
    "To empower local communities with the tools, skills, and networking they need so they can take ownership of their development and live better, secured lives",
    "To advance inclusive governance, impact measurement and diversity through working with communities, furthering peace and security, and contributing to environmental protection and climate action",
    "To coach community-based project implementers on designing projects with local communities and in the sustainable use of resources",
    "To share lessons and evolving knowledge in monitoring and evaluating development project impacts across the entire project cycle",
    "To provide donors, development partners, local authorities and other different stakeholders with local research data for effective policymaking",
    "To influence policymaking by empowering communities with effective tools for advocacy, ensuring they take part in the lawmaking processes that govern them",
  ]

  const workingSectors = [
    {
      title: "Inclusive and Sustainable Development",
      description: "Promoting development that leaves no one behind and ensures environmental sustainability",
    },
    {
      title: "Health and Social Protection",
      description:
        "Targeting priority populations including children under five, pregnant women, elderly people, orphans, widows, people living with disabilities, people living with HIV, migrants, and refugees",
    },
    {
      title: "Gender Equality and Human Rights",
      description: "Cross-cutting areas that are integrated into all our programmes and projects",
    },
    {
      title: "Environmental Protection and Climate Action",
      description: "Focusing on climate action in mitigation and environmental conservation",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-green-700 to-blue-800 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30 mb-6">
              NGO Registration N°742/RGB/NGO/LP/04/2021
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">About ELOHIM-LCSD</h1>
            <p className="text-xl lg:text-2xl text-green-100 mb-8">
              Excellence in Leading, Organizing with Humanity, Integrity, and Mandate to Link up Communities for
              Sustainable Development
            </p>
            <div className="flex justify-center">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LOGO%20LABEL%20ELOHIM%20LCSD.jpg-BWp58MSSJuAoFwLVjHdL05gbUrRKKa.jpeg"
                alt="ELOHIM-LCSD Logo"
                width={200}
                height={200}
                className="rounded-full border-4 border-white/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="p-8 border-green-200">
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Target className="h-8 w-8 text-green-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
                </div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  ELOHIM-LCSD is a non-governmental organization registered in Rwanda as a local NGO and in the Central
                  African Republic as an international NGO. Our mission is to carry out high-impact projects conceived
                  and designed with local partners. These involve community empowerment, impact measurement, technical
                  capacity building, local research, advisory services and advocacy.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We work with project implementers to establish impacts for communities. By doing this, ELOHIM-LCSD
                  contributes to advancing sustainable development from the local level. We have implemented model
                  programmes and projects as well as research in different areas of sustainability.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 border-blue-200">
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Globe className="h-8 w-8 text-blue-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Our Vision</h2>
                </div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  ELOHIM-LCSD's vision is acting locally to advance national and global strategies for socio-economic
                  development. We empower mostly women, girls and vulnerable populations to own their development and
                  improve their quality of life.
                </p>
                <div className="bg-blue-50 p-6 rounded-lg">
                  <blockquote className="text-blue-800 italic text-lg">
                    "As women gain rights, families flourish, and so do societies. That connection is built on a simple
                    truth: Whenever you include a group that's been excluded, you benefit everyone."
                  </blockquote>
                  <cite className="text-blue-600 font-medium mt-2 block">– Melinda French Gates</cite>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              ELOHIM-LCSD operates based on six core values that form our acronym and guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="text-center space-y-4">
                    <div className="flex items-center justify-center gap-4 mb-4">
                      <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">
                        {value.letter}
                      </div>
                      <Icon className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{value.word}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Objectives</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Six key objectives that drive our work and define our impact in communities
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {objectives.map((objective, index) => (
              <Card key={index} className="p-6 border-l-4 border-l-green-500">
                <CardContent className="flex items-start gap-4">
                  <div className="bg-green-100 text-green-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 leading-relaxed">{objective}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Working Sectors */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Key Working Sectors</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our focus areas where we implement programs and projects for maximum community impact
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {workingSectors.map((sector, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900">{sector.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{sector.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* External Collaborators Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">External Collaborators Team (ECT)</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              In terms of expertise (experience, knowledge and skills), ELOHIM-LCSD established and built a special and
              unique technical (partnership and networking) team named "External Collaborators Team (ECT)" composed of
              international and local experts in different areas of development.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              The role of this pool of experts is to provide high-level technical and advisory services by implementing
              projects/programmes, conducting research and overseeing the quality assurance of tasks performed by
              recruited staff.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Get in Touch</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-green-100">
            Ready to partner with us or learn more about our work? We'd love to hear from you.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2">Address</h3>
              <p className="text-green-100">
                5 KK 31 Ave. 726 St.
                <br />
                Kigali, Rwanda
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2">Phone</h3>
              <p className="text-green-100">
                +250 788305448
                <br />
                +250 788643931
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-lg mb-2">Email</h3>
              <p className="text-green-100">elohim.lcsd@gmail.com</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
