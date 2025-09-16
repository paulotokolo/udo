"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Play, Zap, Car, Users, Globe, Shield, Smartphone } from "lucide-react";

const HeroSection = () => {
  const [currentText, setCurrentText] = useState(0);
  const texts = ["Campus Mobility", "Estate Transport", "Smart Cities", "Sustainable Future"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [texts.length]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-blue-950/20">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-500/5 to-green-500/5 rounded-full blur-3xl animate-spin-slow" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:100px_100px] opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Badge */}
          <div className="flex justify-center">
            <Badge variant="secondary" className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-blue-500/10 to-green-500/10 border-blue-500/20 text-blue-400">
              <Zap className="w-4 h-4 mr-2" />
              Revolutionizing African Mobility
            </Badge>
          </div>

          {/* Main heading */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-space-grotesk leading-tight">
              <span className="text-white drop-shadow-lg">
                The Future of
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-green-400 bg-clip-text text-transparent">
                {texts[currentText]}
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Intelligent electric mobility solutions for campuses, estates, and cities. 
              <span className="text-blue-400 font-semibold"> Zero emissions.</span>
              <span className="text-green-400 font-semibold"> Maximum efficiency.</span>
            </p>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto my-12">
            {[
              { icon: Car, label: "EV Fleet", desc: "100% Electric" },
              { icon: Smartphone, label: "Smart Apps", desc: "AI-Powered" },
              { icon: Shield, label: "Safe & Secure", desc: "24/7 Monitoring" },
              { icon: Globe, label: "Pan-Africa", desc: "Expanding Fast" },
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center p-4 rounded-xl bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm border border-white/10 hover:border-blue-500/30 transition-all duration-300 group">
                <div className="p-3 rounded-full bg-gradient-to-r from-blue-500/20 to-green-500/20 group-hover:from-blue-500/30 group-hover:to-green-500/30 transition-all duration-300">
                  <item.icon className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="font-semibold text-sm mt-2">{item.label}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white px-8 py-4 text-lg font-semibold group"
              asChild
            >
              <Link href="/demo">
                Request Demo
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="border-2 border-blue-500/50 bg-blue-500/5 hover:bg-blue-500/10 px-8 py-4 text-lg font-semibold group"
              asChild
            >
              <Link href="#features">
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                See How It Works
              </Link>
            </Button>
          </div>

          {/* Stats preview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto mt-16 pt-8 border-t border-white/10">
            {[
              { value: "50+", label: "Communities Served" },
              { value: "99.9%", label: "Uptime Reliability" },
              { value: "80%", label: "Carbon Reduction" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gradient-to-b from-blue-400 to-green-400 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;