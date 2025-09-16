import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Car, Zap, Battery, MapPin } from "lucide-react";

const InfrastructureSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-gray-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Car className="w-4 h-4 mr-2" />
            Smart Infrastructure
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Electric Fleet &
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Charging Network
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Car,
              title: "Electric Fleet",
              description: "Smart EVs with integrated IoT and telematics",
              features: ["CAN bus integration", "Real-time monitoring", "Predictive maintenance"]
            },
            {
              icon: Battery,
              title: "Battery Management",
              description: "Advanced BMS with health monitoring",
              features: ["SoC optimization", "Thermal management", "Cycle tracking"]
            },
            {
              icon: Zap,
              title: "Charging Stations",
              description: "OCPP-compliant smart charging infrastructure",
              features: ["Load balancing", "Peak optimization", "Remote monitoring"]
            },
            {
              icon: MapPin,
              title: "Route Intelligence",
              description: "AI-powered routing and optimization",
              features: ["Traffic prediction", "Demand forecasting", "Dynamic dispatch"]
            }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <Card 
                key={index}
                className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border-white/20 hover:border-purple-500/40 transition-all duration-300 group"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20 w-fit group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                  <ul className="space-y-1">
                    {item.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default InfrastructureSection;