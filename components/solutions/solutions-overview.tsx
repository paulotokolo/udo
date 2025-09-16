"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, Users, Shield, BarChart3, Globe, Clock } from "lucide-react";

const SolutionsOverview = () => {
  const benefits = [
    {
      icon: Zap,
      title: "100% Electric",
      description: "Zero-emission mobility reducing carbon footprint by up to 80%",
      color: "emerald"
    },
    {
      icon: Users,
      title: "Community-Centric", 
      description: "Tailored solutions for each community's unique mobility needs",
      color: "blue"
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "24/7 monitoring, vetted drivers, and comprehensive safety protocols",
      color: "red"
    },
    {
      icon: BarChart3,
      title: "Data-Driven",
      description: "Real-time analytics and insights to optimize operations",
      color: "purple"
    },
    {
      icon: Globe,
      title: "Pan-African",
      description: "Built for African infrastructure with global technology standards",
      color: "orange"
    },
    {
      icon: Clock,
      title: "Always Available",
      description: "24/7 operations with predictable, reliable service",
      color: "green"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      emerald: "from-emerald-500/20 to-emerald-600/20 text-emerald-400",
      blue: "from-blue-500/20 to-blue-600/20 text-blue-400",
      red: "from-red-500/20 to-red-600/20 text-red-400", 
      purple: "from-purple-500/20 to-purple-600/20 text-purple-400",
      orange: "from-orange-500/20 to-orange-600/20 text-orange-400",
      green: "from-green-500/20 to-green-600/20 text-green-400"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section className="py-24 bg-gradient-to-b from-gray-950/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Zap className="w-4 h-4 mr-2" />
            Why Choose CHARIOTH
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Built for African
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Communities
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our platform combines world-class technology with deep understanding of 
            African mobility challenges to deliver solutions that actually work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={index}
                className="bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm border-white/10 hover:border-blue-500/30 transition-all duration-300 group"
              >
                <CardContent className="p-6 space-y-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${getColorClasses(benefit.color)} w-fit group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SolutionsOverview;