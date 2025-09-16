import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Users, Zap, Shield, Globe, Heart } from "lucide-react";

const ValuesSection = () => {
  const values = [
    {
      icon: Leaf,
      title: "Sustainability First",
      description: "Every solution we build prioritizes environmental responsibility and long-term ecological impact.",
      color: "green"
    },
    {
      icon: Users,
      title: "Community-Centric",
      description: "We design for the people we serve, ensuring every voice is heard and every need is considered.",
      color: "blue"
    },
    {
      icon: Zap,
      title: "Innovation Excellence",
      description: "Pushing boundaries with cutting-edge technology tailored for African infrastructure realities.",
      color: "purple"
    },
    {
      icon: Shield,
      title: "Reliability & Trust",
      description: "Building systems that communities can depend on, with transparency and accountability at our core.",
      color: "orange"
    },
    {
      icon: Globe,
      title: "Pan-African Unity",
      description: "Connecting communities across the continent while respecting local cultures and needs.",
      color: "teal"
    },
    {
      icon: Heart,
      title: "Social Impact",
      description: "Measuring success not just in profits, but in lives improved and communities empowered.",
      color: "red"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      green: "from-green-500/15 to-emerald-500/15 text-green-600 group-hover:from-green-500/25 group-hover:to-emerald-500/25",
      blue: "from-blue-500/15 to-cyan-500/15 text-blue-600 group-hover:from-blue-500/25 group-hover:to-cyan-500/25",
      purple: "from-purple-500/15 to-violet-500/15 text-purple-600 group-hover:from-purple-500/25 group-hover:to-violet-500/25",
      orange: "from-orange-500/15 to-amber-500/15 text-orange-600 group-hover:from-orange-500/25 group-hover:to-amber-500/25",
      teal: "from-teal-500/15 to-cyan-500/15 text-teal-600 group-hover:from-teal-500/25 group-hover:to-cyan-500/25",
      red: "from-red-500/15 to-pink-500/15 text-red-600 group-hover:from-red-500/25 group-hover:to-pink-500/25"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section className="py-24 bg-gradient-to-b from-background to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Heart className="w-4 h-4 mr-2" />
            Our Values
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
            <span className="text-gray-900">
              Principles That
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Guide Our Journey
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our values aren&apos;t just words on a wall—they&apos;re the foundation of every 
            decision we make and every solution we build.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card 
                key={index}
                className="bg-white/80 backdrop-blur-sm border border-gray-200 hover:border-blue-500/30 hover:shadow-lg transition-all duration-300 group"
              >
                <CardContent className="p-8">
                  <div className={`p-4 rounded-xl bg-gradient-to-r ${getColorClasses(value.color)} w-fit mb-6 transition-all duration-300`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900 group-hover:text-blue-600 transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
            <CardContent className="p-12">
              <h3 className="text-2xl md:text-3xl font-bold font-space-grotesk mb-4 text-gray-900">
                Join Us in Shaping Africa&apos;s Mobility Future
              </h3>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                Whether you&apos;re a community leader, technology partner, or someone who shares our vision, 
                there&apos;s a place for you in the CHARIOTH family.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/contact" 
                  className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white font-semibold rounded-lg transition-all duration-200"
                >
                  Get in Touch
                </a>
                <a 
                  href="/solutions" 
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-blue-500 text-blue-600 hover:bg-blue-50 font-semibold rounded-lg transition-all duration-200"
                >
                  Explore Our Work
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;