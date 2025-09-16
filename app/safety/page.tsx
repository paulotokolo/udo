import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Shield, 
  Eye, 
  Phone, 
  Users, 
  Clock, 
  FileCheck,
  AlertTriangle,
  Heart,
  Car,
  Smartphone
} from "lucide-react";
import Link from "next/link";

export default function SafetyPage() {
  const safetyFeatures = [
    {
      icon: Eye,
      title: "24/7 Monitoring",
      description: "Real-time vehicle tracking with live support team oversight",
      details: ["GPS tracking every 30 seconds", "Live video monitoring", "Automated alert systems", "Emergency response protocols"]
    },
    {
      icon: Users,
      title: "Verified Drivers",
      description: "Thoroughly vetted and trained professional drivers",
      details: ["Background checks", "Professional training", "Regular assessments", "Customer feedback monitoring"]
    },
    {
      icon: Phone,
      title: "SOS Emergency",
      description: "One-tap emergency assistance with immediate response",
      details: ["Direct connection to security", "Location sharing", "Emergency contacts alert", "Incident documentation"]
    },
    {
      icon: Car,
      title: "Vehicle Safety",
      description: "Regular maintenance and safety inspections",
      details: ["Daily safety checks", "Preventive maintenance", "Safety equipment checks", "Real-time diagnostics"]
    }
  ];

  const complianceItems = [
    { icon: FileCheck, title: "NDPR Compliance", description: "Full compliance with Nigeria Data Protection Regulation" },
    { icon: Shield, title: "ISO 27001", description: "Information security management certification" },
    { icon: Heart, title: "Safety Standards", description: "Adherence to international transport safety protocols" },
    { icon: AlertTriangle, title: "Incident Response", description: "24-hour emergency response and resolution procedures" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-to-br from-background via-background to-red-950/20 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4 px-4 py-2">
                <Shield className="w-4 h-4 mr-2" />
                Safety & Security
              </Badge>
              
              <h1 className="text-4xl md:text-6xl font-bold font-space-grotesk mb-6 leading-tight">
                <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Your Safety is Our
                </span>
                <br />
                <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                  Top Priority
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
                Comprehensive safety protocols, 24/7 monitoring, and emergency response 
                systems ensure secure transportation for every journey.
              </p>
              
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600"
                asChild
              >
                <Link href="/demo">See Safety Features</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Safety Features */}
        <section className="py-24 bg-gradient-to-b from-red-950/20 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold font-space-grotesk mb-6">
                Comprehensive Safety Features
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Multiple layers of protection ensure your safety throughout your journey
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {safetyFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card 
                    key={index}
                    className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border-white/20 hover:border-red-500/40 transition-all duration-300"
                  >
                    <CardContent className="p-8 space-y-6">
                      <div className="flex items-center space-x-4">
                        <div className="p-4 rounded-xl bg-gradient-to-r from-red-500/20 to-orange-500/20">
                          <Icon className="w-8 h-8 text-red-400" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-semibold">{feature.title}</h3>
                          <p className="text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>
                      
                      <ul className="space-y-3">
                        {feature.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center space-x-3">
                            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-red-500 to-orange-500" />
                            <span className="text-muted-foreground">{detail}</span>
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

        {/* Compliance Section */}
        <section className="py-24 bg-gradient-to-b from-background to-gray-950/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold font-space-grotesk mb-6">
                Compliance & Certifications
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We meet and exceed industry standards for safety, security, and data protection
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {complianceItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card 
                    key={index}
                    className="bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm border-white/10 hover:border-red-500/30 transition-all duration-300 text-center"
                  >
                    <CardContent className="p-6 space-y-4">
                      <div className="p-4 rounded-xl bg-gradient-to-r from-red-500/20 to-orange-500/20 mx-auto w-fit">
                        <Icon className="w-8 h-8 text-red-400" />
                      </div>
                      <h3 className="font-semibold text-lg">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}