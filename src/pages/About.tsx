import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Target, Eye, Users, Award, ArrowRight } from "lucide-react";
import { useSiteConfig } from "@/lib/site-config";
import PageRenderer from "@/components/PageRenderer";

const About = () => {
  const { config } = useSiteConfig();
  const override = (config.pages || []).find((p) => p.slug === "about" && (p.sections?.length || 0) > 0);
  if (override) return <PageRenderer page={override} />;

  const teamMembers = [
    {
      name: "admin",
      role: "Chief Technology Officer",
      experience: "15+ years",
      specialties: ["Network Architecture", "Cloud Solutions", "Strategic Planning"]
    },
    {
      name: "admin",
      role: "Lead Security Engineer",
      experience: "12+ years",
      specialties: ["Cybersecurity", "Risk Assessment", "Compliance"]
    },
    {
      name: "admin",
      role: "Network Engineer",
      experience: "10+ years",
      specialties: ["Network Design and Planning", "Network Setup and Configuration", "Network Maintenance and Optimization"]
    },
    {
      name: "Emily Johnson",
      role: "Support Manager",
      experience: "8+ years",
      specialties: ["Technical Support", "Client Relations", "Training"]
    }
  ];

  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for excellence in every project, delivering solutions that exceed expectations."
    },
    {
      icon: Users,
      title: "Partnership",
      description: "We build long-term partnerships with our clients, becoming an extension of their team."
    },
    {
      icon: Award,
      title: "Innovation",
      description: "We stay ahead of technology trends to provide cutting-edge solutions."
    },
    {
      icon: Eye,
      title: "Transparency",
      description: "We believe in clear communication and transparent pricing with no hidden costs."
    }
  ];

  const stats = [
    { number: "150+", label: "Happy Clients" },
    { number: "500+", label: "Projects Completed" },
    { number: "10+", label: "Years Experience" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-4">About TechSolutions</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Empowering Businesses Through Technology
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              For over a decade, we've been helping businesses leverage technology to achieve their goals. 
              Our team of experienced professionals is dedicated to providing innovative IT solutions that drive growth and success.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2014, TechSolutions began as a small team of passionate IT professionals 
                  who saw the growing need for reliable, comprehensive technology services in the business community.
                </p>
                <p>
                  What started as a local IT support company has evolved into a full-service technology 
                  partner, serving businesses of all sizes across multiple industries. Our growth has been 
                  driven by our commitment to excellence and our ability to adapt to the ever-changing technology landscape.
                </p>
                <p>
                  Today, we're proud to be trusted by over 150 businesses to manage their critical IT infrastructure, 
                  cybersecurity, and digital transformation initiatives. Our success is measured by the success of our clients.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <Card className="shadow-card border-0">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-3">
                    <Target className="h-6 w-6 text-primary" />
                    <CardTitle className="text-lg">Our Mission</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    To empower businesses with reliable, innovative IT solutions that drive growth, 
                    enhance productivity, and secure their digital future.
                  </p>
                </CardContent>
              </Card>
              <Card className="shadow-card border-0">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-3">
                    <Eye className="h-6 w-6 text-primary" />
                    <CardTitle className="text-lg">Our Vision</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    To be the most trusted IT partner for businesses, known for our expertise, 
                    reliability, and commitment to client success.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These core values guide everything we do and shape how we serve our clients.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center shadow-card border-0">
                  <CardHeader>
                    <div className="mx-auto mb-4 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our team of experienced professionals brings together decades of combined expertise 
              in IT services, cybersecurity, and business technology.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="shadow-card border-0">
                <CardHeader className="text-center">
                  <div className="w-20 h-20 bg-hero-gradient rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <p className="text-primary font-medium">{member.role}</p>
                  <Badge variant="secondary" className="mx-auto">{member.experience}</Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">Specialties:</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {member.specialties.map((specialty, i) => (
                        <li key={i}>• {specialty}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-hero-gradient text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Ready to Work With Us?</h2>
          <p className="text-xl text-white/90 mb-8">
            Let's discuss how our expertise can help your business achieve its technology goals.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/contact">
              Start Your Project
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default About;