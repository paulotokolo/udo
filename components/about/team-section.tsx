import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Users, MapPin, Briefcase, Award } from "lucide-react";

const TeamSection = () => {
  const teamStats = [
    {
      icon: Users,
      value: "50+",
      label: "Team Members",
      description: "Diverse professionals across Africa"
    },
    {
      icon: MapPin,
      value: "6",
      label: "Office Locations",
      description: "Lagos, Nairobi, Accra, Cape Town, Kigali, Casablanca"
    },
    {
      icon: Briefcase,
      value: "15+",
      label: "Years Experience",
      description: "Average team experience in mobility & tech"
    },
    {
      icon: Award,
      value: "25+",
      label: "Industry Awards",
      description: "Recognition for innovation and impact"
    }
  ];

  const leadership = [
    {
      name: "Dr. Udo",
      role: "Chief Executive Officer",
      background: "Former Director of Smart Cities at African Development Bank",
      location: "Lagos, Nigeria"
    },
    {
      name: "James Mwangi",
      role: "Chief Technology Officer", 
      background: "Ex-Senior Engineering Manager at Google",
      location: "Nairobi, Kenya"
    },
    {
      name: "Sarah Mensah",
      role: "Chief Operating Officer",
      background: "Former VP Operations at Jumia Technologies",
      location: "Accra, Ghana"
    },
    {
      name: "Dr. Thabo Ndlovu",
      role: "Head of Sustainability",
      background: "Environmental Engineering PhD, 10+ years in green tech",
      location: "Cape Town, South Africa"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Team Stats */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Users className="w-4 h-4 mr-2" />
            Our Team
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
            <span className="text-gray-900">
              World-Class Talent,
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              African Expertise
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-12">
            Our diverse team combines global experience with deep local knowledge, 
            creating solutions that truly serve African communities.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {teamStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-blue-500/10 to-green-500/10 mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="font-semibold text-gray-900 mb-1">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.description}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Leadership Team */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold font-space-grotesk text-gray-900 mb-4">
              Leadership Team
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experienced leaders driving innovation and growth across the African continent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {leadership.map((leader, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm border border-gray-200 hover:border-blue-500/30 hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {leader.name}
                      </h4>
                      <p className="text-blue-600 font-semibold">{leader.role}</p>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {leader.background}
                    </p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-2" />
                      {leader.location}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Culture & Values */}
        <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
          <CardContent className="p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold font-space-grotesk mb-6 text-gray-900">
              Join Our Growing Family
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              We&apos;re always looking for passionate individuals who want to make a real impact 
              on African communities. From engineering to operations, sales to sustainability, 
              we have opportunities for talented people who share our vision.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-2">Remote-First</div>
                <div className="text-muted-foreground">Work from anywhere in Africa</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-2">Growth-Focused</div>
                <div className="text-muted-foreground">Continuous learning opportunities</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 mb-2">Impact-Driven</div>
                <div className="text-muted-foreground">Meaningful work that matters</div>
              </div>
            </div>
            <a 
              href="/contact" 
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white font-semibold rounded-lg transition-all duration-200 text-lg"
            >
              Explore Career Opportunities
            </a>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default TeamSection;