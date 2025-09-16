"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowRight, Mail, Phone, Calendar, Zap } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-gray-950/40 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Main CTA */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-green-500/10 border border-blue-500/20">
                <Zap className="w-4 h-4 mr-2 text-blue-400" />
                <span className="text-sm font-medium text-blue-400">
                  Ready to Get Started?
                </span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk leading-tight">
                <span className="text-white drop-shadow-lg">
                  Transform Your
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  Community&apos;s Mobility
                </span>
              </h2>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                Join leading universities, estates, and organizations across Africa 
                in revolutionizing transportation with intelligent electric mobility.
              </p>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: "< 30 days", label: "Deployment Time" },
                { value: "Zero", label: "Setup Costs" },
                { value: "24/7", label: "Support Included" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white px-8 py-4 text-lg font-semibold group"
                asChild
              >
                <Link href="/demo">
                  <Calendar className="mr-2 h-5 w-5" />
                  Schedule Demo
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-blue-500/50 bg-blue-500/5 hover:bg-blue-500/10 px-8 py-4 text-lg font-semibold"
                asChild
              >
                <Link href="/contact">
                  <Phone className="mr-2 h-5 w-5" />
                  Contact Sales
                </Link>
              </Button>
            </div>
          </div>

          {/* Right side - Contact cards */}
          <div className="space-y-6">
            {/* Demo request card */}
            <Card className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border-white/20 hover:border-blue-500/40 transition-all duration-300">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500/20 to-green-500/20">
                      <Calendar className="w-5 h-5 text-blue-400" />
                    </div>
                    <h3 className="font-semibold text-lg">Request a Demo</h3>
                  </div>
                  <p className="text-muted-foreground">
                    See CHARIOTH in action with a personalized demonstration 
                    tailored to your community&apos;s specific needs.
                  </p>
                  <div className="space-y-3">
                    <Input 
                      placeholder="Your email address" 
                      type="email"
                      className="bg-white/5 border-white/20 focus:border-blue-500/50"
                    />
                    <Button 
                      className="w-full bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600"
                    >
                      Book Demo Call
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Direct contact card */}
            <Card className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border-white/20 hover:border-green-500/40 transition-all duration-300">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-green-500/20 to-blue-500/20">
                      <Phone className="w-5 h-5 text-green-400" />
                    </div>
                    <h3 className="font-semibold text-lg">Talk to Sales</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Speak directly with our mobility experts to discuss 
                    pricing, implementation, and custom solutions.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 text-sm">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <Link 
                        href="mailto:sales@charioth.express" 
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        sales@charioth.express
                      </Link>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <Link 
                        href="tel:+2341234567890" 
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        +234 (0) 123 456 7890
                      </Link>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Partnership card */}
            <Card className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border-white/20 hover:border-purple-500/40 transition-all duration-300">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20">
                      <Zap className="w-5 h-5 text-purple-400" />
                    </div>
                    <h3 className="font-semibold text-lg">Partnership Opportunities</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Explore strategic partnerships, integration opportunities, 
                    and investment collaborations.
                  </p>
                  <Button 
                    variant="outline" 
                    className="w-full border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
                    asChild
                  >
                    <Link href="/partners">
                      Learn More
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom banner */}
        <div className="mt-16 pt-8 border-t border-white/10 text-center">
          <p className="text-muted-foreground mb-4">
            Trusted by leading organizations across Africa
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {[
              "University of Lagos",
              "Eko Atlantic",
              "Landmark Group", 
              "Federal University of Technology",
              "Lekki Gardens"
            ].map((partner, index) => (
              <div key={index} className="text-sm font-medium text-muted-foreground">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;