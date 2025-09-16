"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Smartphone, 
  MapPin, 
  CreditCard, 
  Shield, 
  Zap, 
  Users,
  Clock,
  BarChart3,
  Route,
  Battery,
  Wifi,
  Globe
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Smartphone,
      title: "Mobile-First Experience",
      description: "Intuitive rider and driver apps with offline capabilities, real-time tracking, and seamless booking experience.",
      category: "User Experience",
      color: "blue"
    },
    {
      icon: MapPin,
      title: "Intelligent Routing",
      description: "AI-powered route optimization with real-time traffic analysis, demand forecasting, and dynamic dispatch.",
      category: "Smart Technology",
      color: "green"
    },
    {
      icon: CreditCard,
      title: "Flexible Payments",
      description: "Multiple payment options including digital wallets, USSD, bank transfers, and crypto-ready infrastructure.",
      category: "FinTech",
      color: "purple"
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "24/7 monitoring, SOS features, background-checked drivers, and comprehensive safety protocols.",
      category: "Security",
      color: "red"
    },
    {
      icon: Battery,
      title: "EV Fleet Management",
      description: "Smart charging infrastructure, battery health monitoring, and predictive maintenance systems.",
      category: "Sustainability",
      color: "emerald"
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Real-time dashboards, ridership insights, carbon impact tracking, and performance optimization.",
      category: "Data Intelligence",
      color: "orange"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "from-blue-500/10 to-blue-600/10 border-blue-500/20 text-blue-400",
      green: "from-green-500/10 to-green-600/10 border-green-500/20 text-green-400",
      purple: "from-purple-500/10 to-purple-600/10 border-purple-500/20 text-purple-400",
      red: "from-red-500/10 to-red-600/10 border-red-500/20 text-red-400",
      emerald: "from-emerald-500/10 to-emerald-600/10 border-emerald-500/20 text-emerald-400",
      orange: "from-orange-500/10 to-orange-600/10 border-orange-500/20 text-orange-400"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-background to-gray-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Zap className="w-4 h-4 mr-2" />
            Platform Features
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
            <span className="text-white drop-shadow-lg">
              Built for the Future of
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              African Mobility
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our comprehensive platform combines cutting-edge technology with deep understanding 
            of African mobility challenges to deliver world-class transportation solutions.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="relative bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm border-white/10 hover:border-blue-500/30 transition-all duration-500 group overflow-hidden"
              >
                {/* Animated background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${getColorClasses(feature.color)} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <CardContent className="relative p-8">
                  {/* Category badge */}
                  <div className="flex items-center justify-between mb-6">
                    <Badge variant="outline" className="text-xs font-medium bg-white/5 border-white/20">
                      {feature.category}
                    </Badge>
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${getColorClasses(feature.color)} group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-white transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed group-hover:text-gray-300 transition-colors">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-white/10">
          {[
            { icon: Clock, value: "< 3 min", label: "Average Wait Time" },
            { icon: Users, value: "10K+", label: "Daily Active Users" },
            { icon: Route, value: "500+", label: "Active Routes" },
            { icon: Wifi, value: "99.9%", label: "API Uptime" }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center group space-y-4">
                <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-blue-500/10 to-green-500/10 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-blue-400" />
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;