import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Settings, Rocket, ArrowRight } from "lucide-react";
import Link from "next/link";

const ImplementationSection = () => {
  const phases = [
    {
      icon: Calendar,
      title: "Planning & Setup",
      duration: "Week 1-2", 
      description: "Site assessment, requirement gathering, and system configuration",
      activities: [
        "Campus/Estate mapping and geo-fencing",
        "Route planning and stop placement",
        "Integration with existing systems",
        "Staff training and onboarding"
      ]
    },
    {
      icon: Users,
      title: "Pilot Deployment",
      duration: "Week 3-4",
      description: "Limited rollout with selected users and routes for testing",
      activities: [
        "Deploy pilot fleet (5-10 vehicles)",
        "Onboard beta users and drivers",
        "Test core functionality and integrations", 
        "Gather feedback and optimize"
      ]
    },
    {
      icon: Settings,
      title: "System Optimization",
      duration: "Week 5-6",
      description: "Fine-tuning based on pilot feedback and performance data",
      activities: [
        "Route optimization and schedule adjustments",
        "Payment system configuration",
        "Safety protocols implementation",
        "Performance monitoring setup"
      ]
    },
    {
      icon: Rocket,
      title: "Full Launch",
      duration: "Week 7+",
      description: "Complete rollout with ongoing support and monitoring",
      activities: [
        "Full fleet deployment",
        "Community-wide user onboarding",
        "24/7 operations and support",
        "Continuous improvement and scaling"
      ]
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-950/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            Implementation Process
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              From Concept to
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Live Operations
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our proven implementation process ensures smooth deployment 
            with minimal disruption to your community.
          </p>
        </div>

        {/* Implementation timeline */}
        <div className="relative mb-16">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 to-green-500 hidden md:block" />
          
          <div className="space-y-12 md:space-y-24">
            {phases.map((phase, index) => {
              const Icon = phase.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={index} 
                  className={`relative flex items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:block">
                    <div className="p-4 rounded-full bg-gradient-to-r from-blue-600 to-green-500 shadow-lg">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  
                  {/* Content card */}
                  <Card className={`w-full md:w-5/12 bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border-white/20 hover:border-blue-500/40 transition-all duration-300 ${isEven ? 'md:mr-auto' : 'md:ml-auto'}`}>
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-center space-x-4 md:hidden">
                        <div className="p-3 rounded-lg bg-gradient-to-r from-blue-600 to-green-500">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {phase.duration}
                        </Badge>
                      </div>
                      
                      <div className="hidden md:flex items-center justify-between">
                        <h3 className="text-xl font-semibold">{phase.title}</h3>
                        <Badge variant="outline" className="text-xs">
                          {phase.duration}
                        </Badge>
                      </div>
                      
                      <h3 className="text-xl font-semibold md:hidden">{phase.title}</h3>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        {phase.description}
                      </p>
                      
                      <ul className="space-y-2">
                        {phase.activities.map((activity, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-green-500 mt-2 flex-shrink-0" />
                            <span className="text-muted-foreground">{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-blue-500/10 to-green-500/10 border-blue-500/20">
          <CardContent className="p-8 text-center space-y-6">
            <h3 className="text-2xl font-bold">Ready to Get Started?</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our implementation team is ready to help you transform your community&apos;s 
              mobility. Schedule a consultation to discuss your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 group"
                asChild
              >
                <Link href="/demo">
                  Schedule Consultation
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">Contact Implementation Team</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ImplementationSection;