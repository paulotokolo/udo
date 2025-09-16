import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code, Book, Terminal, Users } from "lucide-react";
import Link from "next/link";

const APISection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-purple-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            <Code className="w-4 h-4 mr-2" />
            Developer Platform
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Build with Our
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Open Platform
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive APIs and SDKs to integrate CHARIOTH into your existing systems
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            {
              icon: Book,
              title: "API Documentation",
              description: "Comprehensive REST and GraphQL API docs with interactive examples"
            },
            {
              icon: Terminal,
              title: "SDKs & Libraries",
              description: "Official SDKs for JavaScript, Python, PHP, and mobile platforms"
            },
            {
              icon: Users,
              title: "Developer Community",
              description: "Active community with support, examples, and best practices"
            }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <Card 
                key={index}
                className="bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-sm border-white/10 hover:border-purple-500/30 transition-all duration-300 text-center"
              >
                <CardContent className="p-8 space-y-4">
                  <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20 w-fit mx-auto">
                    <Icon className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
              asChild
            >
              <Link href="/docs">View API Docs</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/developers">Join Developer Program</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default APISection;