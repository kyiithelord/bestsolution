import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
const innovationHero = "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=1200&h=600&fit=crop";
import { 
  Brain, 
  Cpu, 
  Shield, 
  Zap, 
  Eye,
  ArrowRight,
  TrendingUp,
  Users,
  Phone,
  Briefcase,
  Globe,
  Rocket,
  Sparkles
} from "lucide-react";
import { useSiteConfig } from "@/lib/site-config";
import PageRenderer from "@/components/PageRenderer";

const Innovation = () => {
  const { config } = useSiteConfig();
  const override = (config.pages || []).find((p) => p.slug === "innovation" && (p.sections?.length || 0) > 0);
  if (override) return <PageRenderer page={override} />;

  const innovations = [
    {
      id: 1,
      title: "AI-Powered Analytics",
      description: "Next-generation machine learning algorithms that predict market trends with 95% accuracy.",
      category: "Artificial Intelligence",
      status: "Beta Testing",
      impact: "High",
      icon: Brain,
      color: "bg-gradient-to-br from-purple-500 to-pink-500"
    },
    {
      id: 2,
      title: "Quantum Computing Framework",
      description: "Revolutionary quantum processing capabilities for complex computational challenges.",
      category: "Quantum Tech",
      status: "Research Phase",
      impact: "Revolutionary",
      icon: Zap,
      color: "bg-gradient-to-br from-blue-500 to-cyan-500"
    },
    {
      id: 3,
      title: "Neural Network Security",
      description: "Advanced cybersecurity solutions powered by adaptive neural networks.",
      category: "Cybersecurity",
      status: "Production Ready",
      impact: "Critical",
      icon: Shield,
      color: "bg-gradient-to-br from-green-500 to-teal-500"
    },
    {
      id: 4,
      title: "Edge Computing Platform",
      description: "Ultra-low latency processing at the edge for real-time applications.",
      category: "Infrastructure",
      status: "Pilot Program",
      impact: "Transformative",
      icon: Cpu,
      color: "bg-gradient-to-br from-orange-500 to-red-500"
    },
    {
      id: 5,
      title: "Global Mesh Network",
      description: "Decentralized communication network for seamless global connectivity.",
      category: "Networking",
      status: "Prototype",
      impact: "Global",
      icon: Globe,
      color: "bg-gradient-to-br from-indigo-500 to-purple-500"
    },
    {
      id: 6,
      title: "Autonomous Systems",
      description: "Self-managing infrastructure that adapts and optimizes in real-time.",
      category: "Automation",
      status: "Development",
      impact: "Industry-wide",
      icon: Rocket,
      color: "bg-gradient-to-br from-yellow-500 to-orange-500"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Production Ready": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Beta Testing": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "Pilot Program": return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "Development": return "bg-orange-500/20 text-orange-400 border-orange-500/30";
      case "Prototype": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "Research Phase": return "bg-cyan-500/20 text-cyan-400 border-cyan-500/30";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "Revolutionary": return "bg-gradient-to-r from-purple-600 to-pink-600";
      case "Transformative": return "bg-gradient-to-r from-blue-600 to-cyan-600";
      case "Critical": return "bg-gradient-to-r from-green-600 to-teal-600";
      case "Industry-wide": return "bg-gradient-to-r from-orange-600 to-red-600";
      case "Global": return "bg-gradient-to-r from-indigo-600 to-purple-600";
      case "High": return "bg-gradient-to-r from-yellow-600 to-orange-600";
      default: return "bg-gradient-to-r from-gray-600 to-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-background/90">
      {/* Hero Section */}
      <section className="relative px-4 pt-16 pb-12 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={innovationHero} 
            alt="Innovation Technology Lab" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-background/40"></div>
        </div>
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-primary/10 backdrop-blur-sm rounded-full px-6 py-2 mb-8">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Innovation Lab</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent mb-6">
            Shaping Tomorrow's
            <span className="block bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Technology Today
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            Discover our cutting-edge research and breakthrough innovations that are 
            defining the future of technology and transforming industries worldwide.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary group" asChild>
              <Link to="/contact">
                <span className="mr-2">Get Involved</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/10" asChild>
              <Link to="/portfolio">
                <Briefcase className="mr-2 w-4 h-4" />
                View Portfolio
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Innovation Grid */}
      <section className="px-4 pb-12 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Current Innovation Pipeline
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From concept to reality - explore our ongoing projects that are pushing 
              the boundaries of what's possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {innovations.map((innovation) => {
              const IconComponent = innovation.icon;
              return (
                <Card key={innovation.id} className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary/10">
                  <CardContent className="p-0">
                    <div className={`${innovation.color} p-6 relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                      <div className="relative flex items-center justify-between">
                        <IconComponent className="w-8 h-8 text-white" />
                        <Badge className={`${getImpactColor(innovation.impact)} text-white border-0`}>
                          {innovation.impact}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline" className="text-xs">
                          {innovation.category}
                        </Badge>
                        <Badge className={`text-xs ${getStatusColor(innovation.status)}`}>
                          {innovation.status}
                        </Badge>
                      </div>
                      
                      <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                        {innovation.title}
                      </h3>
                      
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                        {innovation.description}
                      </p>
                      
                      <Button variant="ghost" size="sm" className="w-full group-hover:bg-primary/10 group-hover:text-primary transition-all">
                        <span className="mr-2">Learn More</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 pb-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border-primary/20 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <Rocket className="w-12 h-12 text-primary mx-auto mb-6" />
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Ready to Build the Future?
              </h3>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join our innovation journey and collaborate with us on groundbreaking 
                projects that will shape tomorrow's technology landscape.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-primary to-primary/80">
                  Start Collaboration
                </Button>
                <Button size="lg" variant="outline">
                  Contact Research Team
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Innovation;