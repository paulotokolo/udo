"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Zap, Car, Smartphone, Cloud, Shield, BarChart3 } from "lucide-react";
import Link from "next/link";

const TechnologyHero = () => {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-background via-background to-purple-950/20 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-500/5 to-cyan-500/5 rounded-full blur-3xl animate-spin-slow" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Zap className="w-4 h-4 mr-2" />
            Technology Platform
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold font-space-grotesk mb-6 leading-tight">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              World-Class Technology
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              African-Built Solutions
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            Our cutting-edge platform combines global best practices with deep understanding 
            of African infrastructure challenges to deliver reliable, scalable mobility solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 group"
              asChild
            >
              <Link href="/demo">
                See Technology Demo
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/docs">Developer Docs</Link>
            </Button>
          </div>

          {/* Tech stack overview */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
            {[
              { icon: Car, label: "EV Fleet", color: "emerald" },
              { icon: Smartphone, label: "Mobile Apps", color: "blue" },
              { icon: Cloud, label: "Cloud Platform", color: "purple" },
              { icon: Shield, label: "Security", color: "red" },
              { icon: BarChart3, label: "Analytics", color: "orange" },
              { icon: Zap, label: "IoT/Charging", color: "yellow" }
            ].map((tech, index) => {
              const Icon = tech.icon;
              const colors = {
                emerald: "from-emerald-500/20 to-emerald-600/20 text-emerald-400",
                blue: "from-blue-500/20 to-blue-600/20 text-blue-400",
                purple: "from-purple-500/20 to-purple-600/20 text-purple-400",
                red: "from-red-500/20 to-red-600/20 text-red-400",
                orange: "from-orange-500/20 to-orange-600/20 text-orange-400",
                yellow: "from-yellow-500/20 to-yellow-600/20 text-yellow-400"
              };
              
              return (
                <Card 
                  key={index}
                  className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border-white/20 hover:border-purple-500/40 transition-all duration-300 group"
                >
                  <CardContent className="p-4 text-center space-y-3">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${colors[tech.color as keyof typeof colors]} mx-auto w-fit group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-sm">{tech.label}</h3>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Key stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-8 border-t border-white/10">
          {[
            { value: "99.99%", label: "API Uptime" },
            { value: "< 100ms", label: "Response Time" },
            { value: "5 Regions", label: "Data Centers" },
            { value: "ISO 27001", label: "Security Certified" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnologyHero;