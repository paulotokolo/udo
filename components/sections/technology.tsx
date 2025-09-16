"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Zap, 
  Battery, 
  Smartphone, 
  Cloud, 
  Shield, 
  BarChart3,
  Car,
  Wifi,
  MapPin,
  CreditCard,
  Users,
  Globe
} from "lucide-react";

const TechnologySection = () => {
  const techStacks = [
    {
      id: "fleet",
      title: "EV Fleet & Charging",
      icon: Car,
      description: "Smart electric vehicles with integrated IoT, battery management, and intelligent charging infrastructure.",
      features: [
        {
          icon: Battery,
          title: "Smart Battery Management",
          description: "Real-time SoC monitoring, predictive maintenance, and optimized charging cycles"
        },
        {
          icon: Zap,
          title: "OCPP Charging Stations", 
          description: "Industry-standard charging infrastructure with load balancing and peak optimization"
        },
        {
          icon: BarChart3,
          title: "Telematics Integration",
          description: "CAN bus data collection, driver behavior analysis, and fleet optimization"
        }
      ]
    },
    {
      id: "apps",
      title: "Mobile & Web Apps",
      icon: Smartphone,
      description: "Native mobile applications and responsive web platforms designed for African connectivity challenges.",
      features: [
        {
          icon: Wifi,
          title: "Offline-First Design",
          description: "Works seamlessly with poor connectivity, store-and-forward capabilities"
        },
        {
          icon: MapPin,
          title: "Smart Routing Engine",
          description: "AI-powered route optimization with traffic prediction and demand forecasting"
        },
        {
          icon: Users,
          title: "Multi-Tenant Architecture",
          description: "Scalable platform supporting multiple campuses and estates simultaneously"
        }
      ]
    },
    {
      id: "platform",
      title: "Cloud Platform",
      icon: Cloud,
      description: "Scalable microservices architecture with real-time data processing and advanced analytics.",
      features: [
        {
          icon: Shield,
          title: "Enterprise Security",
          description: "End-to-end encryption, RBAC, audit trails, and NDPR/GDPR compliance"
        },
        {
          icon: Globe,
          title: "Multi-Region Deployment",
          description: "Pan-African infrastructure with edge computing and CDN optimization"
        },
        {
          icon: CreditCard,
          title: "Payment Integration",
          description: "Multiple gateways, wallets, USSD, and cryptocurrency-ready infrastructure"
        }
      ]
    }
  ];

  const techSpecs = [
    { label: "API Uptime", value: "99.99%" },
    { label: "Response Time", value: "< 100ms" },
    { label: "Data Centers", value: "5 Regions" },
    { label: "Security Certifications", value: "ISO 27001" }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-gray-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Zap className="w-4 h-4 mr-2" />
            Technology Stack
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
            <span className="text-white drop-shadow-lg">
              World-Class Technology
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              African-Built Solutions
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our cutting-edge technology stack combines global best practices with 
            deep understanding of African infrastructure challenges and opportunities.
          </p>
        </div>

        {/* Technology tabs */}
        <Tabs defaultValue="fleet" className="mb-16">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mb-8 bg-gray-900/50 backdrop-blur-sm">
            {techStacks.map((stack) => {
              const Icon = stack.icon;
              return (
                <TabsTrigger 
                  key={stack.id} 
                  value={stack.id}
                  className="flex items-center space-x-2 py-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-green-500"
                >
                  <Icon className="w-5 h-5" />
                  <span className="hidden sm:inline">{stack.title}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {techStacks.map((stack) => (
            <TabsContent key={stack.id} value={stack.id} className="space-y-8">
              {/* Stack overview */}
              <Card className="bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm border-white/10">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-6">
                    <div className="p-4 rounded-xl bg-gradient-to-r from-blue-500/20 to-green-500/20">
                      <stack.icon className="w-8 h-8 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3">{stack.title}</h3>
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        {stack.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Features grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stack.features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <Card 
                      key={index}
                      className="bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm border-white/10 hover:border-blue-500/30 transition-all duration-300 group"
                    >
                      <CardContent className="p-6">
                        <div className="space-y-4">
                          <div className="p-3 rounded-lg bg-gradient-to-r from-blue-500/10 to-green-500/10 w-fit group-hover:scale-110 transition-transform">
                            <Icon className="w-6 h-6 text-blue-400" />
                          </div>
                          <h4 className="font-semibold text-lg">{feature.title}</h4>
                          <p className="text-muted-foreground leading-relaxed">
                            {feature.description}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Architecture diagram placeholder */}
        <Card className="mb-16 bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm border-white/10">
          <CardContent className="p-8">
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-bold">System Architecture</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { name: "Mobile Apps", desc: "React Native/Flutter", icon: Smartphone },
                  { name: "API Gateway", desc: "GraphQL + REST", icon: Globe },
                  { name: "Microservices", desc: "Node.js/Python", icon: Cloud },
                  { name: "Data Layer", desc: "PostgreSQL + Redis", icon: BarChart3 }
                ].map((component, index) => {
                  const Icon = component.icon;
                  return (
                    <div key={index} className="text-center space-y-3">
                      <div className="p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-green-500/10 mx-auto w-fit">
                        <Icon className="w-8 h-8 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{component.name}</h4>
                        <p className="text-sm text-muted-foreground">{component.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tech specs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {techSpecs.map((spec, index) => (
            <div key={index} className="text-center space-y-2">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                {spec.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {spec.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnologySection;