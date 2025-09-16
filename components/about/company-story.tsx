import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Lightbulb, Zap } from "lucide-react";

const CompanyStory = () => {
  const milestones = [
    {
      year: "2019",
      title: "The Vision Born",
      description: "Founded with a mission to solve Africa's unique mobility challenges through innovative technology."
    },
    {
      year: "2020",
      title: "First Pilot Program",
      description: "Launched our first campus mobility solution at University of Lagos, serving 5,000+ students daily."
    },
    {
      year: "2021",
      title: "Pan-African Expansion", 
      description: "Extended operations to Ghana, Kenya, and South Africa, adapting to local infrastructure needs."
    },
    {
      year: "2022",
      title: "Technology Leadership",
      description: "Achieved 99.9% platform uptime and launched our AI-powered route optimization engine."
    },
    {
      year: "2023",
      title: "Sustainable Impact",
      description: "Reached carbon-neutral operations and prevented 2,500+ tons of CO₂ emissions."
    },
    {
      year: "2024",
      title: "Innovation Hub",
      description: "Established R&D centers in Lagos and Nairobi, focusing on African-specific mobility solutions."
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mission & Vision */}
        <div className="text-center mb-20">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Lightbulb className="w-4 h-4 mr-2" />
            Our Purpose
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-12">
            <span className="text-gray-900">
              Driven by Purpose,
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Powered by Innovation
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="p-4 rounded-full bg-gradient-to-r from-blue-500/15 to-green-500/15 w-fit mx-auto mb-6">
                  <Target className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To democratize access to intelligent, sustainable transportation solutions 
                  that connect communities and drive economic growth across Africa.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white/80 backdrop-blur-sm border border-gray-200 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="p-4 rounded-full bg-gradient-to-r from-green-500/15 to-blue-500/15 w-fit mx-auto mb-6">
                  <Eye className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  A connected Africa where every community has access to reliable, 
                  clean, and intelligent mobility solutions that enhance quality of life.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Company Journey */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4 px-4 py-2">
              <Zap className="w-4 h-4 mr-2" />
              Our Journey
            </Badge>
            <h3 className="text-3xl md:text-4xl font-bold font-space-grotesk text-gray-900">
              Building the Future, Step by Step
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {milestones.map((milestone, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm border border-gray-200 hover:border-blue-500/30 hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                      {milestone.year}
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold mb-3 text-gray-900 group-hover:text-blue-600 transition-colors">
                    {milestone.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {milestone.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyStory;