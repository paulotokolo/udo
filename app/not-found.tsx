"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { 
  ArrowRight, 
  Home, 
  Search, 
  MapPin, 
  AlertTriangle,
  Car,
  Zap
} from "lucide-react";

export default function NotFound() {
  const [currentText, setCurrentText] = useState(0);
  const texts = ["Lost?", "Confused?", "Misplaced?", "Wandering?"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [texts.length]);

  const quickLinks = [
    { name: "Homepage", href: "/", icon: Home, description: "Return to our main page" },
    { name: "Solutions", href: "/solutions", icon: MapPin, description: "Explore our mobility solutions" },
    { name: "Technology", href: "/technology", icon: Zap, description: "Learn about our tech stack" },
    { name: "About Us", href: "/about", icon: Car, description: "Discover our story and mission" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <section className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-background via-background to-blue-50 relative overflow-hidden">
          {/* Background elements */}
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-500/5 to-green-500/5 rounded-full blur-3xl animate-spin-slow" />
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            {/* 404 Display */}
            <div className="mb-8">
              <Badge variant="secondary" className="mb-4 px-4 py-2 bg-gradient-to-r from-red-500/15 to-orange-500/15 border-red-500/30 text-red-700">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Page Not Found
              </Badge>
              
              <div className="text-8xl md:text-9xl font-bold font-space-grotesk mb-4">
                <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  404
                </span>
              </div>
              
              <h1 className="text-3xl md:text-5xl font-bold font-space-grotesk mb-6">
                <span className="text-gray-900">Oops! You seem </span>
                <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  {texts[currentText]}
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8">
                Don&apos;t worry, even the best navigators sometimes take a wrong turn. 
                Let&apos;s get you back on the right route to discovering Africa&apos;s mobility future.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 group"
                asChild
              >
                <Link href="/">
                  <Home className="mr-2 h-5 w-5" />
                  Back to Homepage
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-blue-500/50 bg-blue-500/5 hover:bg-blue-500/10"
                asChild
              >
                <Link href="/solutions">
                  <Search className="mr-2 h-5 w-5" />
                  Explore Solutions
                </Link>
              </Button>
            </div>

            {/* Quick Links Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {quickLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <Card 
                    key={index}
                    className="bg-white/80 backdrop-blur-sm border border-gray-200 hover:border-blue-500/30 hover:shadow-lg transition-all duration-300 group"
                  >
                    <CardContent className="p-6 text-center">
                      <Link href={link.href} className="block">
                        <div className="p-3 rounded-full bg-gradient-to-r from-blue-500/15 to-green-500/15 group-hover:from-blue-500/25 group-hover:to-green-500/25 w-fit mx-auto mb-4 transition-all duration-300">
                          <Icon className="w-6 h-6 text-blue-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                          {link.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {link.description}
                        </p>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Help Section */}
        <section className="py-16 bg-gradient-to-b from-gray-50 to-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold font-space-grotesk mb-4 text-gray-900">
              Still Can&apos;t Find What You&apos;re Looking For?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our team is here to help you navigate to the right destination.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-white border border-gray-200">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Get in Touch</h3>
                  <p className="text-muted-foreground mb-4">
                    Reach out to our support team for personalized assistance.
                  </p>
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/contact">Contact Support</Link>
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="bg-white border border-gray-200">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Request a Demo</h3>
                  <p className="text-muted-foreground mb-4">
                    See our platform in action with a personalized demonstration.
                  </p>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600" asChild>
                    <Link href="/demo">Schedule Demo</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}