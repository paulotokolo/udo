"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  GraduationCap, 
  Building2, 
  Globe, 
  ArrowRight, 
  Users, 
  Clock, 
  Shield,
  Zap,
  MapPin,
  Calendar
} from "lucide-react";

const SolutionsSection = () => {
  const solutions = [
    {
      id: "cmaas",
      icon: GraduationCap,
      title: "Campus Mobility as a Service",
      subtitle: "CMaaS",
      description: "Transform university and campus transportation with intelligent electric shuttles, student-friendly apps, and seamless integration with academic schedules.",
      features: [
        "Student ID integration & SSO",
        "Class-change peak optimization",
        "Late-night safety shuttles",
        "Subsidized fares & department codes",
        "Exam schedule coordination"
      ],
      stats: [
        { label: "Universities", value: "25+" },
        { label: "Students", value: "50K+" },
        { label: "Daily Trips", value: "5K+" }
      ],
      color: "blue",
      gradient: "from-blue-600 to-cyan-500"
    },
    {
      id: "emaas",
      icon: Building2,
      title: "Estate Mobility as a Service", 
      subtitle: "EMaaS",
      description: "Revolutionize residential estate transportation with smart shuttles, visitor management, and community-focused mobility solutions.",
      features: [
        "Resident registry sync",
        "Visitor temporary access codes",
        "Quiet hours compliance",
        "HOA billing & family accounts",
        "Community announcements"
      ],
      stats: [
        { label: "Estates", value: "40+" },
        { label: "Residents", value: "30K+" },
        { label: "Uptime", value: "99.9%" }
      ],
      color: "green", 
      gradient: "from-green-600 to-emerald-500"
    },
    {
      id: "city",
      icon: Globe,
      title: "City-wide Transport",
      subtitle: "Future Ready",
      description: "Scale to city-wide operations with inter-tenant roaming, regional passes, and comprehensive urban mobility insights for municipalities.",
      features: [
        "Multi-tenant roaming",
        "Regional transit passes",
        "Municipal analytics",
        "Congestion insights",
        "Public-private partnerships"
      ],
      stats: [
        { label: "Cities", value: "5+" },
        { label: "Coverage", value: "Pan-Africa" },
        { label: "Growth", value: "200%" }
      ],
      color: "purple",
      gradient: "from-purple-600 to-violet-500"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-950/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Globe className="w-4 h-4 mr-2" />
            Our Solutions
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
            <span className="text-white drop-shadow-lg">
              Mobility Solutions for
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Every Community
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From university campuses to residential estates and entire cities, our platform 
            adapts to serve diverse mobility needs across Africa.
          </p>
        </div>

        {/* Solutions grid */}
        <div className="space-y-12">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            const isReversed = index % 2 === 1;
            
            return (
              <Card 
                key={solution.id}
                className="overflow-hidden bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm border-white/10 hover:border-blue-500/30 transition-all duration-500"
              >
                <CardContent className="p-0">
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${isReversed ? 'lg:grid-flow-col-dense' : ''}`}>
                    {/* Content side */}
                    <div className={`p-8 lg:p-12 flex flex-col justify-center ${isReversed ? 'lg:col-start-2' : ''}`}>
                      <div className="space-y-6">
                        {/* Header */}
                        <div className="space-y-4">
                          <div className="flex items-center space-x-4">
                            <div className={`p-4 rounded-xl bg-gradient-to-r ${solution.gradient} shadow-lg`}>
                              <Icon className="w-8 h-8 text-white" />
                            </div>
                            <div>
                              <Badge variant="outline" className="mb-2 text-xs">
                                {solution.subtitle}
                              </Badge>
                              <h3 className="text-2xl font-bold">{solution.title}</h3>
                            </div>
                          </div>
                          <p className="text-muted-foreground text-lg leading-relaxed">
                            {solution.description}
                          </p>
                        </div>

                        {/* Features */}
                        <div className="space-y-3">
                          <h4 className="font-semibold text-lg">Key Features:</h4>
                          <ul className="space-y-2">
                            {solution.features.map((feature, idx) => (
                              <li key={idx} className="flex items-center space-x-3">
                                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${solution.gradient}`} />
                                <span className="text-muted-foreground">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* CTA */}
                        <Button 
                          className={`bg-gradient-to-r ${solution.gradient} hover:opacity-90 w-fit group`}
                          asChild
                        >
                          <Link href={`/solutions/${solution.id}`}>
                            Learn More
                            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </Button>
                      </div>
                    </div>

                    {/* Stats side */}
                    <div className={`p-8 lg:p-12 bg-gradient-to-br from-gray-900/50 to-gray-800/30 ${isReversed ? 'lg:col-start-1' : ''}`}>
                      <div className="space-y-8">
                        {/* Stats grid */}
                        <div className="grid grid-cols-3 gap-6">
                          {solution.stats.map((stat, idx) => (
                            <div key={idx} className="text-center">
                              <div className={`text-3xl font-bold bg-gradient-to-r ${solution.gradient} bg-clip-text text-transparent`}>
                                {stat.value}
                              </div>
                              <div className="text-sm text-muted-foreground mt-1">
                                {stat.label}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Feature highlights */}
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            {[
                              { icon: Users, label: "Multi-tenant" },
                              { icon: Clock, label: "24/7 Operations" },
                              { icon: Shield, label: "Safety First" },
                              { icon: MapPin, label: "Geo-fencing" }
                            ].map((item, idx) => {
                              const ItemIcon = item.icon;
                              return (
                                <div key={idx} className="flex items-center space-x-2 p-3 rounded-lg bg-white/5 backdrop-blur-sm">
                                  <ItemIcon className="w-4 h-4 text-blue-400" />
                                  <span className="text-sm font-medium">{item.label}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 pt-16 border-t border-white/10">
          <h3 className="text-2xl font-bold mb-4">
            Ready to transform your community&apos;s mobility?
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join leading universities, estates, and cities across Africa in revolutionizing 
            transportation with our intelligent mobility platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600"
              asChild
            >
              <Link href="/demo">Schedule Demo</Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              asChild
            >
              <Link href="/contact">Contact Sales</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;