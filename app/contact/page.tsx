"use client";

import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  MessageCircle,
  Calendar,
  Users,
  Building
} from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  const contactMethods = [
    {
      icon: Phone,
      title: "Phone Support",
      description: "Speak directly with our mobility experts",
      contact: "+234 (0) 123 456 7890",
      href: "tel:+2341234567890",
      availability: "Mon-Fri 8AM-6PM WAT"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Get detailed responses to your inquiries", 
      contact: "hello@charioth.express",
      href: "mailto:hello@charioth.express",
      availability: "24/7 Response"
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Instant support through our chat system",
      contact: "Available on website",
      href: "#chat",
      availability: "24/7 Available"
    },
    {
      icon: Calendar,
      title: "Schedule Meeting",
      description: "Book a consultation with our team",
      contact: "Book online",
      href: "/demo",
      availability: "Flexible scheduling"
    }
  ];

  const offices = [
    {
      city: "Lagos, Nigeria",
      address: "Victoria Island, Lagos State",
      role: "Headquarters & Operations",
      timezone: "GMT+1"
    },
    {
      city: "Abuja, Nigeria", 
      address: "Central Business District",
      role: "Government Relations",
      timezone: "GMT+1"
    },
    {
      city: "Nairobi, Kenya",
      address: "Westlands District",
      role: "East Africa Operations",
      timezone: "GMT+3"
    },
    {
      city: "Accra, Ghana",
      address: "Airport City",
      role: "West Africa Expansion",
      timezone: "GMT+0"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-to-br from-background via-background to-blue-950/20 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-green-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4 px-4 py-2">
                <MessageCircle className="w-4 h-4 mr-2" />
                Get in Touch
              </Badge>
              
              <h1 className="text-4xl md:text-6xl font-bold font-space-grotesk mb-6 leading-tight">
                <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Let&apos;s Transform
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  Your Community
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                Ready to revolutionize your community&apos;s mobility? Our team is here to help you 
                get started with CHARIOTH&apos;s intelligent transportation solutions.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-24 bg-gradient-to-b from-blue-950/20 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold font-space-grotesk mb-6">
                Multiple Ways to Reach Us
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Choose the method that works best for you
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <Card 
                    key={index}
                    className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border-white/20 hover:border-blue-500/40 transition-all duration-300 group cursor-pointer"
                  >
                    <CardContent className="p-6 space-y-4 text-center">
                      <div className="p-4 rounded-xl bg-gradient-to-r from-blue-500/20 to-green-500/20 mx-auto w-fit group-hover:scale-110 transition-transform">
                        <Icon className="w-8 h-8 text-blue-400" />
                      </div>
                      <h3 className="font-semibold text-lg">{method.title}</h3>
                      <p className="text-sm text-muted-foreground">{method.description}</p>
                      <Link 
                        href={method.href}
                        className="text-blue-400 hover:text-blue-300 transition-colors font-medium block"
                      >
                        {method.contact}
                      </Link>
                      <p className="text-xs text-muted-foreground">{method.availability}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-24 bg-gradient-to-b from-background to-gray-950/20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border-white/20">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold font-space-grotesk mb-4">Send Us a Message</h2>
                  <p className="text-muted-foreground">
                    Fill out the form below and we&apos;ll get back to you within 24 hours
                  </p>
                </div>

                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">First Name</label>
                      <Input 
                        placeholder="Enter your first name"
                        className="bg-white/5 border-white/20 focus:border-blue-500/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Last Name</label>
                      <Input 
                        placeholder="Enter your last name"
                        className="bg-white/5 border-white/20 focus:border-blue-500/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <Input 
                      type="email"
                      placeholder="Enter your email address"
                      className="bg-white/5 border-white/20 focus:border-blue-500/50"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Organization</label>
                      <Input 
                        placeholder="University, Estate, Company"
                        className="bg-white/5 border-white/20 focus:border-blue-500/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Inquiry Type</label>
                      <Select>
                        <SelectTrigger className="bg-white/5 border-white/20 focus:border-blue-500/50">
                          <SelectValue placeholder="Select inquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="demo">Request Demo</SelectItem>
                          <SelectItem value="pricing">Pricing Information</SelectItem>
                          <SelectItem value="partnership">Partnership</SelectItem>
                          <SelectItem value="support">Technical Support</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <Textarea 
                      placeholder="Tell us about your mobility needs and how we can help..."
                      rows={6}
                      className="bg-white/5 border-white/20 focus:border-blue-500/50 resize-none"
                    />
                  </div>

                  <Button 
                    size="lg" 
                    className="w-full bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Office Locations */}
        <section className="py-24 bg-gradient-to-b from-gray-950/20 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold font-space-grotesk mb-6">
                Our Global Presence
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                CHARIOTH offices across Africa, supporting communities continent-wide
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {offices.map((office, index) => (
                <Card 
                  key={index}
                  className="bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm border-white/10 hover:border-blue-500/30 transition-all duration-300"
                >
                  <CardContent className="p-6 space-y-3">
                    <div className="flex items-center space-x-2 mb-3">
                      <MapPin className="w-5 h-5 text-blue-400" />
                      <h3 className="font-semibold text-lg">{office.city}</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">{office.address}</p>
                    <p className="text-blue-400 text-sm font-medium">{office.role}</p>
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{office.timezone}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}