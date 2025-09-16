import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Check, X } from "lucide-react";

const ComparisonSection = () => {
  const comparison = [
    {
      feature: "Electric Vehicles",
      charioth: true,
      traditional: false,
      description: "100% electric fleet vs diesel/petrol vehicles"
    },
    {
      feature: "Real-time Tracking",
      charioth: true, 
      traditional: false,
      description: "Live GPS tracking and ETA predictions"
    },
    {
      feature: "Mobile Booking",
      charioth: true,
      traditional: false, 
      description: "App-based booking vs flag-down system"
    },
    {
      feature: "Digital Payments",
      charioth: true,
      traditional: false,
      description: "Cashless transactions with multiple payment options"
    },
    {
      feature: "Safety Features",
      charioth: true,
      traditional: false,
      description: "SOS, driver verification, and 24/7 monitoring"
    },
    {
      feature: "Route Optimization",
      charioth: true,
      traditional: false,
      description: "AI-powered routing vs fixed inefficient routes"
    },
    {
      feature: "Carbon Neutral",
      charioth: true,
      traditional: false,
      description: "Zero emissions vs high carbon footprint"
    },
    {
      feature: "Predictable Pricing",
      charioth: true,
      traditional: false,
      description: "Transparent upfront pricing vs negotiable fares"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-gray-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            Comparison
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              CHARIOTH vs
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Traditional Transport
            </span>
          </h2>
        </div>

        <Card className="bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm border-white/10">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
              {/* Headers */}
              <div className="p-6 border-b border-white/10 lg:border-r lg:border-b-0">
                <h3 className="text-xl font-semibold">Features</h3>
              </div>
              <div className="p-6 border-b border-white/10 lg:border-r lg:border-b-0 bg-gradient-to-r from-blue-500/10 to-green-500/10">
                <h3 className="text-xl font-semibold text-center">CHARIOTH</h3>
              </div>
              <div className="p-6 border-b border-white/10">
                <h3 className="text-xl font-semibold text-center">Traditional Transport</h3>
              </div>

              {/* Comparison rows */}
              {comparison.map((item, index) => (
                <div key={index} className="contents">
                  <div className="p-4 border-b border-white/10 lg:border-r">
                    <div>
                      <h4 className="font-medium">{item.feature}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="p-4 border-b border-white/10 lg:border-r text-center bg-gradient-to-r from-blue-500/5 to-green-500/5">
                    {item.charioth ? (
                      <Check className="w-6 h-6 text-green-400 mx-auto" />
                    ) : (
                      <X className="w-6 h-6 text-red-400 mx-auto" />
                    )}
                  </div>
                  
                  <div className="p-4 border-b border-white/10 text-center">
                    {item.traditional ? (
                      <Check className="w-6 h-6 text-green-400 mx-auto" />
                    ) : (
                      <X className="w-6 h-6 text-red-400 mx-auto" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ComparisonSection;