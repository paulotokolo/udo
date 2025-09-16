import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Lock, Eye, FileCheck } from "lucide-react";

const SecuritySection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-950/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Shield className="w-4 h-4 mr-2" />
            Security & Compliance
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Enterprise Security
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              & Privacy Protection
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              icon: Lock,
              title: "Data Encryption",
              description: "End-to-end encryption with AES-256 at rest and TLS 1.3 in transit"
            },
            {
              icon: Eye,
              title: "Privacy Compliance",
              description: "NDPR/GDPR aligned with comprehensive audit trails"
            },
            {
              icon: Shield,
              title: "Access Control",
              description: "Role-based permissions with multi-factor authentication"
            },
            {
              icon: FileCheck,
              title: "Certifications",
              description: "ISO 27001 certified with regular security assessments"
            }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <Card 
                key={index}
                className="bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm border-white/10 hover:border-purple-500/30 transition-all duration-300"
              >
                <CardContent className="p-8 flex items-center space-x-6">
                  <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20 flex-shrink-0">
                    <Icon className="w-8 h-8 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;