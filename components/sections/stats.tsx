"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  MapPin, 
  Zap, 
  Leaf, 
  Clock, 
  Car,
  BarChart3,
  TrendingUp
} from "lucide-react";

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

const Counter = ({ end, duration = 2000, suffix = "", prefix = "" }: CounterProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration]);

  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
};

const StatsSection = () => {
  const mainStats = [
    {
      icon: Users,
      value: 75000,
      suffix: "+",
      label: "Active Users",
      description: "Students, residents, and commuters using our platform daily",
      color: "blue"
    },
    {
      icon: MapPin,
      value: 65,
      suffix: "+",
      label: "Communities Served",
      description: "Universities, estates, and corporate campuses across Africa",
      color: "green"
    },
    {
      icon: Car,
      value: 450,
      suffix: "+",
      label: "EV Fleet Size",
      description: "Electric minibuses, shuttles, and e-trikes in active service",
      color: "purple"
    },
    {
      icon: Leaf,
      value: 2500,
      suffix: " tons",
      label: "CO₂ Saved",
      description: "Carbon emissions prevented through electric mobility",
      color: "emerald"
    }
  ];

  const operationalStats = [
    { 
      icon: Clock, 
      value: "2.3", 
      unit: "min", 
      label: "Average Wait Time",
      trend: "↓ 40% vs traditional transport"
    },
    { 
      icon: TrendingUp, 
      value: "99.7", 
      unit: "%", 
      label: "On-Time Performance",
      trend: "↑ Industry leading reliability"
    },
    { 
      icon: Zap, 
      value: "1.2", 
      unit: "kWh/km", 
      label: "Energy Efficiency",
      trend: "↓ 60% vs diesel alternatives"
    },
    { 
      icon: BarChart3, 
      value: "4.8", 
      unit: "/5.0", 
      label: "User Rating",
      trend: "↑ Consistently improving"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "from-blue-500 to-blue-600",
      green: "from-green-500 to-green-600", 
      purple: "from-purple-500 to-purple-600",
      emerald: "from-emerald-500 to-emerald-600"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section className="py-24 bg-gradient-to-b from-gray-950/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <BarChart3 className="w-4 h-4 mr-2" />
            Impact & Performance
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
            <span className="text-white drop-shadow-lg">
              Driving Real Impact
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Across Africa
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our platform is transforming mobility across the continent, delivering 
            measurable improvements in efficiency, sustainability, and user experience.
          </p>
        </div>

        {/* Main stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {mainStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card 
                key={index}
                className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border-white/20 hover:border-blue-500/40 transition-all duration-500 group overflow-hidden"
              >
                <CardContent className="p-6 relative">
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${getColorClasses(stat.color)} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  
                  <div className="relative space-y-4">
                    {/* Icon */}
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${getColorClasses(stat.color)} shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    
                    {/* Value */}
                    <div className={`text-4xl font-bold bg-gradient-to-r ${getColorClasses(stat.color)} bg-clip-text text-transparent`}>
                      <Counter 
                        end={stat.value} 
                        suffix={stat.suffix}
                        duration={2500}
                      />
                    </div>
                    
                    {/* Label & description */}
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{stat.label}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {stat.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Operational metrics */}
        <Card className="bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm border-white/10 mb-16">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-2">Operational Excellence</h3>
              <p className="text-muted-foreground">
                Real-time performance metrics across our platform
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {operationalStats.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <div key={index} className="text-center space-y-3 group">
                    <div className="p-4 rounded-full bg-gradient-to-r from-blue-500/10 to-green-500/10 mx-auto w-fit group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                        {metric.value}
                        <span className="text-lg text-muted-foreground ml-1">
                          {metric.unit}
                        </span>
                      </div>
                      <div className="font-semibold mt-1">{metric.label}</div>
                      <div className="text-sm text-muted-foreground mt-2">
                        {metric.trend}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Impact highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-500/20">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-blue-400 mb-2">15 Countries</div>
              <div className="font-semibold mb-1">Pan-African Presence</div>
              <div className="text-sm text-muted-foreground">
                From Nigeria to Kenya, Ghana to South Africa
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-500/20">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-green-400 mb-2">24/7</div>
              <div className="font-semibold mb-1">Always Available</div>
              <div className="text-sm text-muted-foreground">
                Round-the-clock operations and support
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/20">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-purple-400 mb-2">99.9%</div>
              <div className="font-semibold mb-1">Platform Uptime</div>
              <div className="text-sm text-muted-foreground">
                Enterprise-grade reliability and performance
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;