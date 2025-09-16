import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Car, 
  Smartphone, 
  Cloud, 
  Database,
  Zap,
  Shield,
  BarChart3,
  Globe
} from "lucide-react";

const TechStackSection = () => {
  const stacks = [
    {
      id: "mobile",
      title: "Mobile Applications",
      icon: Smartphone,
      description: "Native mobile apps built for African connectivity challenges",
      technologies: [
        { name: "React Native", description: "Cross-platform development" },
        { name: "Offline-First", description: "SQLite local storage" },
        { name: "Real-time Sync", description: "Background synchronization" },
        { name: "Push Notifications", description: "Firebase & native alerts" }
      ]
    },
    {
      id: "backend", 
      title: "Backend Platform",
      icon: Cloud,
      description: "Scalable microservices architecture with real-time processing",
      technologies: [
        { name: "Node.js & Python", description: "High-performance APIs" },
        { name: "GraphQL", description: "Flexible data querying" },
        { name: "Microservices", description: "Independent, scalable services" },
        { name: "Message Queues", description: "Kafka for event streaming" }
      ]
    },
    {
      id: "data",
      title: "Data & Analytics", 
      icon: BarChart3,
      description: "Real-time analytics and intelligent insights platform",
      technologies: [
        { name: "PostgreSQL", description: "Primary transactional database" },
        { name: "Redis", description: "Caching and session management" },
        { name: "TimescaleDB", description: "Time-series telemetry data" },
        { name: "Machine Learning", description: "Predictive analytics" }
      ]
    },
    {
      id: "infrastructure",
      title: "Cloud Infrastructure",
      icon: Globe,
      description: "Multi-region deployment with edge computing optimization",
      technologies: [
        { name: "Kubernetes", description: "Container orchestration" },
        { name: "Multi-Region", description: "Pan-African data centers" },
        { name: "CDN", description: "Global content delivery" },
        { name: "Auto-Scaling", description: "Dynamic resource allocation" }
      ]
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-purple-950/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Database className="w-4 h-4 mr-2" />
            Technology Stack
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Enterprise-Grade
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Technology Platform
            </span>
          </h2>
        </div>

        <Tabs defaultValue="mobile" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8 bg-gray-900/50 backdrop-blur-sm">
            {stacks.map((stack) => {
              const Icon = stack.icon;
              return (
                <TabsTrigger 
                  key={stack.id} 
                  value={stack.id}
                  className="flex items-center space-x-2 py-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-cyan-500"
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline text-xs">{stack.title}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {stacks.map((stack) => {
            const Icon = stack.icon;
            return (
              <TabsContent key={stack.id} value={stack.id}>
                <div className="space-y-8">
                  <Card className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border-white/20">
                    <CardContent className="p-8">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20">
                          <Icon className="w-8 h-8 text-purple-400" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold">{stack.title}</h3>
                          <p className="text-muted-foreground text-lg">{stack.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {stack.technologies.map((tech, index) => (
                      <Card 
                        key={index}
                        className="bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm border-white/10 hover:border-purple-500/30 transition-all duration-300"
                      >
                        <CardContent className="p-6">
                          <h4 className="font-semibold text-lg mb-2">{tech.name}</h4>
                          <p className="text-muted-foreground">{tech.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
};

export default TechStackSection;