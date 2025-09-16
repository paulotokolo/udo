"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Globe, GraduationCap, Building2, MapPin } from "lucide-react";
import Link from "next/link";

const SolutionsHero = () => {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-background via-background to-blue-950/20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Globe className="w-4 h-4 mr-2" />
            Mobility Solutions
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold font-space-grotesk mb-6 leading-tight">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Transforming Mobility
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Across Africa
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            From university campuses to residential estates and entire cities, 
            our intelligent mobility platform adapts to serve every community&apos;s unique needs.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 group"
              asChild
            >
              <Link href="/demo">
                Schedule Demo
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/contact">Contact Sales</Link>
            </Button>
          </div>
        </div>

        {/* Quick overview cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: GraduationCap,
              title: "Campus Mobility",
              subtitle: "CMaaS",
              description: "University and campus transportation with student-friendly features",
              highlights: ["50+ Universities", "Student ID Integration", "Academic Scheduling"],
              href: "/solutions/cmaas",
              color: "blue"
            },
            {
              icon: Building2,
              title: "Estate Mobility", 
              subtitle: "EMaaS",
              description: "Residential estate transport with community-focused solutions",
              highlights: ["40+ Estates", "Visitor Management", "Family Accounts"],
              href: "/solutions/emaas", 
              color: "green"
            },
            {
              icon: MapPin,
              title: "City-wide Transport",
              subtitle: "Future Ready",
              description: "Scalable urban mobility for municipalities and regions",
              highlights: ["5+ Cities", "Multi-tenant", "Regional Passes"],
              href: "/solutions/city",
              color: "purple"
            }
          ].map((solution, index) => {
            const Icon = solution.icon;
            const gradients = {
              blue: "from-blue-600 to-cyan-500",
              green: "from-green-600 to-emerald-500", 
              purple: "from-purple-600 to-violet-500"
            };
            
            return (
              <Card 
                key={index}
                className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border-white/20 hover:border-blue-500/40 transition-all duration-300 group cursor-pointer"
                onClick={() => window.location.href = solution.href}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">
                      {solution.subtitle}
                    </Badge>
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${gradients[solution.color as keyof typeof gradients]} group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold group-hover:text-blue-400 transition-colors">
                    {solution.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {solution.description}
                  </p>
                  
                  <ul className="space-y-1">
                    {solution.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${gradients[solution.color as keyof typeof gradients]}`} />
                        <span className="text-muted-foreground">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full justify-between group-hover:text-blue-400"
                    asChild
                  >
                    <Link href={solution.href}>
                      Learn More
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SolutionsHero;