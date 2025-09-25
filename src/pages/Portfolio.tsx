import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Link } from "react-router-dom";
const portfolioHero = "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=1200&h=600&fit=crop";
import { ExternalLink, Calendar, Users, Award, ArrowRight, Lightbulb, Phone } from "lucide-react";
import { useSiteConfig } from "@/lib/site-config";
import PageRenderer from "@/components/PageRenderer";
import Reveal from "@/components/ui/reveal";
import TiltCard from "@/components/ui/tilt-card";

const Portfolio = () => {
  const { config } = useSiteConfig();
  const override = (config.pages || []).find((p) => p.slug === "portfolio" && (p.sections?.length || 0) > 0);
  if (override) return <PageRenderer page={override} />;

  const projects = [
    {
      id: 1,
      title: "Enterprise Network Overhaul",
      client: "TechCorp Solutions",
      category: "Network Infrastructure",
      duration: "6 months",
      teamSize: "8 engineers",
      description: "Complete network infrastructure redesign for a 500+ employee corporation, including fiber backbone implementation and WiFi 6 deployment.",
      technologies: ["Cisco", "Fortinet", "VMware", "WiFi 6"],
      results: [
        "40% improvement in network speed",
        "99.9% uptime achieved",
        "Reduced IT support tickets by 60%"
      ],
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop",
      featured: true
    },
    {
      id: 2,
      title: "Custom CRM Development",
      client: "Sales Dynamics Inc",
      category: "Software Development",
      duration: "8 months",
      teamSize: "5 developers",
      description: "Built a comprehensive customer relationship management system with advanced analytics and mobile app integration.",
      technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
      results: [
        "25% increase in sales efficiency",
        "Real-time analytics dashboard",
        "Mobile-first responsive design"
      ],
      image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=400&h=300&fit=crop",
      featured: true
    },
    {
      id: 3,
      title: "Cybersecurity Implementation",
      client: "FinanceFirst Bank",
      category: "Cybersecurity",
      duration: "4 months",
      teamSize: "6 specialists",
      description: "Comprehensive security audit and implementation of multi-layered security protocols for financial institution.",
      technologies: ["Firewall", "SIEM", "Endpoint Protection", "MFA"],
      results: [
        "Zero security breaches post-implementation",
        "Compliance with financial regulations",
        "Employee security training completed"
      ],
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop",
      featured: false
    },
    {
      id: 4,
      title: "Cloud Migration Project",
      client: "RetailChain Plus",
      category: "Cloud Services",
      duration: "5 months",
      teamSize: "7 engineers",
      description: "Migrated legacy on-premise systems to AWS cloud infrastructure with zero downtime deployment strategy.",
      technologies: ["AWS", "Docker", "Kubernetes", "Terraform"],
      results: [
        "50% reduction in infrastructure costs",
        "Improved scalability and performance",
        "Automated backup and disaster recovery"
      ],
      image: "https://images.unsplash.com/photo-1483058712412-4245e9b90334?w=400&h=300&fit=crop",
      featured: false
    },
    {
      id: 5,
      title: "24/7 IT Support Implementation",
      client: "MedCare Facilities",
      category: "IT Support",
      duration: "Ongoing",
      teamSize: "12 technicians",
      description: "Established comprehensive IT support system for healthcare network with critical system monitoring.",
      technologies: ["ServiceNow", "Remote Monitoring", "Ticketing System"],
      results: [
        "Average response time: 15 minutes",
        "99.8% client satisfaction rate",
        "24/7 critical system monitoring"
      ],
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=300&fit=crop",
      featured: true
    },
    {
      id: 6,
      title: "E-commerce Platform Development",
      client: "Fashion Forward",
      category: "Software Development",
      duration: "10 months",
      teamSize: "9 developers",
      description: "Custom e-commerce platform with advanced inventory management and AI-powered recommendation engine.",
      technologies: ["Vue.js", "Python", "MongoDB", "AI/ML"],
      results: [
        "300% increase in online sales",
        "Automated inventory management",
        "AI-powered product recommendations"
      ],
      image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=400&h=300&fit=crop",
      featured: false
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "TechCorp Solutions",
      role: "CTO",
      content: "The network overhaul exceeded our expectations. Our productivity has increased dramatically, and the team's expertise was evident throughout the project.",
      rating: 5
    },
    {
      name: "Michael Chen",
      company: "Sales Dynamics Inc",
      role: "CEO",
      content: "The custom CRM solution has transformed how we manage our customer relationships. The ROI was apparent within the first quarter.",
      rating: 5
    },
    {
      name: "Amanda Rodriguez",
      company: "FinanceFirst Bank",
      role: "Security Director",
      content: "Their cybersecurity implementation gave us complete peace of mind. The thorough approach and ongoing support have been exceptional.",
      rating: 5
    }
  ];

  const categories = ["All", "Network Infrastructure", "Software Development", "Cybersecurity", "Cloud Services", "IT Support"];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-12 bg-section-gradient overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={portfolioHero} 
            alt="Tech Portfolio Showcase" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-background/40"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <Reveal as="div">
              <Badge variant="secondary" className="mb-4">Our Work</Badge>
            </Reveal>
            <Reveal as="h1" className="text-4xl md:text-5xl font-bold text-foreground mb-6" delayMs={50}>
              Successful IT Projects & Case Studies
            </Reveal>
            <Reveal as="p" className="text-xl text-muted-foreground leading-relaxed mb-8" delayMs={120}>
              Explore our portfolio of successful IT implementations, from network overhauls to custom software development. 
              Each project showcases our commitment to delivering exceptional results.
            </Reveal>
            <Reveal as="div" className="flex flex-col sm:flex-row gap-4 justify-center" delayMs={180}>
              <Button size="lg" asChild>
                <Link to="/contact">
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/innovation">
                  See Innovation
                  <Lightbulb className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button key={category} variant="outline" size="sm">
                {category}
              </Button>
            ))}
          </div>

          {/* Featured Projects */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-8">Featured Projects</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {projects.filter(project => project.featured).map((project) => (
                <Card key={project.id} className="shadow-card border-0 overflow-hidden">
                  <div className="aspect-video bg-muted relative">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                      Featured
                    </Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                        <CardDescription className="text-sm text-muted-foreground">
                          {project.client} • {project.category}
                        </CardDescription>
                      </div>
                      <Badge variant="outline">{project.category}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{project.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span className="text-muted-foreground">{project.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-primary" />
                        <span className="text-muted-foreground">{project.teamSize}</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Key Results:</h4>
                      <ul className="space-y-1">
                        {project.results.map((result, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-center space-x-2">
                            <Award className="h-3 w-3 text-primary flex-shrink-0" />
                            <span>{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <Button className="w-full" asChild>
                      <Link to="/contact">
                        View Case Study
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* All Projects */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-8">All Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Card key={project.id} className="shadow-card border-0">
                  <div className="aspect-video bg-muted relative">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    {project.featured && (
                      <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    <CardDescription className="text-sm">
                      {project.client}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Badge variant="outline" className="text-xs">{project.category}</Badge>
                    <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                    <Button size="sm" variant="outline" className="w-full" asChild>
                      <Link to="/contact">
                        Learn More
                        <ExternalLink className="ml-2 h-3 w-3" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-12 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Reveal as="h2" className="text-3xl font-bold text-foreground mb-4">What Our Clients Say</Reveal>
            <Reveal as="p" className="text-muted-foreground max-w-2xl mx-auto" delayMs={60}>
              Don't just take our word for it. Here's what our satisfied clients have to say about our work.
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Reveal key={index} as="div" delayMs={index * 80}>
                <TiltCard className="rounded-xl">
                  <Card className="shadow-card border-0">
                    <CardContent className="pt-6">
                      <div className="flex mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Award key={i} className="h-4 w-4 text-primary fill-current" />
                        ))}
                      </div>
                      <p className="text-muted-foreground mb-4 italic">"{testimonial.content}"</p>
                      <div>
                        <p className="font-semibold text-foreground">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}, {testimonial.company}</p>
                      </div>
                    </CardContent>
                  </Card>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-hero-gradient text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl text-white/90 mb-8">
            Let's discuss how we can help transform your business with our proven IT solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">
                Start Your Project
                <ExternalLink className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              View All Services
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;