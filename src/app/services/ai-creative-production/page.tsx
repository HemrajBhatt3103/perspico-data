'use client'

import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Sparkles,
  CheckCircle,
  ArrowRight,
  ChevronDown,
  Menu,
  Mail,
  Phone,
  MapPin,
  ArrowLeft
} from 'lucide-react'
import Link from 'next/link'

export default function AICreativeProductionPage() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesList = [
    {
      title: "Business Intelligence & Dashboards",
      href: "/services/business-intelligence",
    },
    {
      title: "Supply Chain & Operations Analytics",
      href: "/services/supply-chain",
    },
    {
      title: "Sustainability & Carbon Footprint Analytics",
      href: "/services/sustainability",
    },
    {
      title: "Product & Technology Analytics",
      href: "/services/product-analytics",
    },
    {
      title: "Data Automation",
      href: "/services/data-automation",
    },
    {
      title: "Integration",
      href: "/services/integration",
    }
  ]

  const services = [
    "AI Commercials",
    "Architectural Visualization",
    "Product Visualization",
    "AI Brand Films",
    "Social Media Creatives",
    "3D Product Renders",
    "Campaign Visuals"
  ]

  const benefits = [
    "Reduce production costs",
    "Launch campaigns faster",
    "Visualize concepts before production",
    "Create premium marketing assets at scale"
  ]

  const process = [
    "Discovery",
    "Creative Direction",
    "AI Production",
    "Review & Refinement",
    "Final Delivery"
  ]

  const technologies = [
    "Google Veo",
    "Runway",
    "Midjourney",
    "Flux",
    "Adobe Creative Cloud"
  ]

  const { scrollY } = useScroll();
  const headerBackground = useTransform(scrollY, [0, 100], ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.95)']);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <motion.header style={{ backgroundColor: headerBackground }} className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b border-gray-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                <img
                  src="/perspico_data_logo.png"
                  alt="Perspico Data Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-heading text-2xl">Perspico Data</span>
            </Link>

            <nav className="hidden md:flex items-center space-x-8">
              <div
                className="relative"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <button className="flex items-center text-gray-700 hover:text-blue-600 transition-colors">
                  Services
                  <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 w-64 bg-white border border-gray-200 rounded-lg shadow-lg"
                  >
                    <ul className="py-2">
                      {servicesList.map((service) => (
                        <li key={service.href}>
                          <a href={service.href} className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600">{service.title}</a>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </div>
              <a href="/#about" className="text-gray-700 hover:text-blue-600 transition-colors">About</a>
              <a href="/services/case-studies" target="_blank" rel="noopener noreferrer">Case Studies</a>
              <a href="/#infrastructure" className="text-gray-700 hover:text-blue-600 transition-colors">Infrastructure</a>
              <a href="/#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
              <Button asChild className="bg-blue-600 hover:bg-blue-700"><a href="/#contact">Book Consultation</a></Button>
            </nav>
            <button className="md:hidden" onClick={() => { }}>
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-blue-50 to-cyan-50 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-200/50 rounded-full filter blur-3xl opacity-50"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-200/50 rounded-full filter blur-3xl opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <Link
              href="/"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
            >
              <div className="w-8 h-8 bg-white/50 rounded-full flex items-center justify-center mr-2 border border-gray-200/50">
                <ArrowLeft className="w-5 h-5 " />
              </div>
              Back to Home
            </Link>

            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div>
                <Badge className="mb-2 bg-blue-100 text-blue-800 border-blue-200">Digital & AI Service</Badge>
                <h1 className="font-heading text-4xl md:text-6xl text-gray-900 leading-tight">
                  AI Creative Production
                </h1>
              </div>
            </div>

            <p className="text-xl text-gray-600 max-w-3xl">
              AI-powered visual storytelling for brands, products and architectural experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-3xl md:text-4xl text-gray-900 mb-6">
                Service Overview
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Create premium AI-generated visuals, cinematic commercials and immersive marketing assets without traditional production limitations. We combine the power of advanced generative model pipelines with professional editing tools to deliver breathtaking, photorealistic results.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Whether you need high-fidelity architectural renders, dynamic product showcases, or fully realized cinematic stories, our team utilizes advanced neural techniques to bring your visions to life on a fraction of traditional timelines.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Photorealistic Renderings</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Rapid Concept Turnaround</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Multi-Channel Visuals</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Scalable Assets</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <Card className="border-0 shadow-xl overflow-hidden max-w-2xl mx-auto bg-gradient-to-br from-gray-50 to-white">
                <div className="h-2 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                <CardContent className="p-8">
                  <div className="mb-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider">
                      Studio Service
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl text-gray-900 mb-4">Delivered by Lazlle & Co.</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    This service is delivered by our dedicated technology and creative studio. We combine cutting-edge AI technologies and expert development workflows to ensure your projects are delivered with pixel-perfect precision, extreme performance, and custom-tailored branding.
                  </p>
                  <div className="flex items-center space-x-3 pt-6 border-t border-gray-100">
                    <div className="text-sm">
                      <span className="font-semibold text-gray-900 block">Lazlle & Co.</span>
                      <span className="text-gray-500">In-house Creative & Tech Studio</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Included */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-3xl md:text-4xl text-gray-900 mb-6">
              Services Included
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive visual production solutions cover a wide range of capabilities
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center mb-4">
                      <CheckCircle className="w-6 h-6 text-indigo-600" />
                    </div>
                    <CardTitle className="font-heading text-xl">{item}</CardTitle>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-gray-900 mb-6">
              Business Benefits
            </h2>
            <p className="text-xl text-gray-600">
              Why leading organizations choose AI-powered creative production for their campaigns
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-4 p-6 bg-gray-50 rounded-xl"
              >
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-lg text-gray-700 font-medium">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-3xl md:text-4xl text-gray-900 mb-6">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How we take your visual ideas from creative direction to final delivery
            </p>
          </motion.div>

          <div className="grid md:grid-cols-5 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative text-center bg-white p-6 rounded-xl shadow-sm border border-gray-100"
              >
                <div className="w-12 h-12 bg-indigo-600 text-white font-heading text-lg rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  {index + 1}
                </div>
                <h3 className="font-heading text-lg font-semibold">{step}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies We Use */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-3xl md:text-4xl text-gray-900 mb-6">
              Technologies We Use
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Industry-standard tools and cutting-edge creative AI models
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 border border-gray-100 rounded-xl px-6 py-3 shadow-sm hover:shadow-md transition-shadow text-center font-heading text-lg text-gray-900"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl text-white mb-6">
              Ready to Accelerate Your Transformation?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how our creative AI production services can elevate your brand visual assets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#contact">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4">
                  Book Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                <img src="/perspico_data_logo.png" alt="Perspico Data Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-heading text-2xl">Perspico Data</span>
            </div>
            <div>
              <h4 className="font-heading mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                {servicesList.map(service => (
                  <li key={service.href}><a href={service.href} className="hover:text-white transition-colors">{service.title.split('&')[0]}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-heading mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="/services/privacy-policy" target="_blank" className="hover:text-white transition-colors" rel="noopener noreferrer">Privacy Policy</a> </li>
                <li><a href="/services/case-studies" target="_blank" className="hover:text-white transition-colors" rel="noopener noreferrer">Case Studies</a> </li>
                <li><a href="/#infrastructure" className="hover:text-white transition-colors">Infrastructure</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading mb-4">UK Office</h4>
              <ul className="space-y-2 text-gray-400">
                <li><MapPin className="inline w-4 h-4 mr-2" />London, UK</li>
                <li><a href="mailto:info@perspicodata.com" className="hover:text-white transition-colors"><Mail className="inline w-4 h-4 mr-2" />info@perspicodata.com</a></li>
                <li><a href="tel:+447825247759" className="hover:text-white transition-colors"><Phone className="inline w-4 h-4 mr-2" />+44 7825247759</a></li>
              </ul>
            </div>
          </div>
          <Separator className="my-8 bg-gray-800" />
          <div className="text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Perspico Data. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
