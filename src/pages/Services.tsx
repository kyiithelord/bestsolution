import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
const servicesHero = "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=600&fit=crop";
import { 
  Network, 
  Code, 
  Shield, 
  Cloud, 
  HeadphonesIcon, 
  ArrowRight,
  CheckCircle,
  DollarSign,
  Briefcase,
  Lightbulb
} from "lucide-react";
import { useSiteConfig } from "@/lib/site-config";
import PageRenderer from "@/components/PageRenderer";
import Reveal from "@/components/ui/reveal";
import TiltCard from "@/components/ui/tilt-card";

const Services = () => {
  const { config } = useSiteConfig();
  const override = (config.pages || []).find((p) => p.slug === "services" && (p.sections?.length || 0) > 0);
  if (override) return <PageRenderer page={override} />;

  const services = [
    {
      icon: Network,
      title: "Network Setup & Maintenance",
      description: "Professional network infrastructure design, installation, and ongoing maintenance services.",
      features: [
        "Network design and planning",
        "Hardware installation and configuration",
        "24/7 network monitoring",
        "Performance optimization",
        "Troubleshooting and repairs"
      ],
      pricing: "Starting at $299/month",
      popular: false
    },
    {
      icon: Code,
      title: "Software Development",
      description: "Custom software solutions tailored to your business needs and requirements.",
      features: [
        "Custom application development",
        "Web and mobile applications",
        "Database design and integration",
        "API development and integration",
        "Ongoing maintenance and support"
      ],
      pricing: "Starting at $150/hour",
      popular: true
    },
    {
      icon: Shield,
      title: "Cybersecurity Solutions",
      description: "Comprehensive security solutions to protect your business from digital threats.",
      features: [
        "Security assessment and auditing",
        "Firewall configuration",
        "Endpoint protection",
        "Employee security training",
        "Incident response planning"
      ],
      pricing: "Starting at $199/month",
      popular: false
    },
    {
      icon: Cloud,
      title: "Cloud Services",
      description: "Cloud migration, management, and optimization services for modern businesses.",
      features: [
        "Cloud migration planning",
        "Multi-cloud management",
        "Backup and disaster recovery",
        "Cost optimization",
        "Performance monitoring"
      ],
      pricing: "Starting at $249/month",
      popular: false
    },
    {
      icon: HeadphonesIcon,
      title: "IT Support",
      description: "24/7 remote and onsite IT support to keep your business running smoothly.",
      features: [
        "24/7 technical support",
        "Remote desktop assistance",
        "Onsite support when needed",
        "Hardware and software troubleshooting",
        "User training and documentation"
      ],
      pricing: "Starting at $99/month",
      popular: true
    }
  ];

  const benefits = [
    "Free initial consultation and assessment",
    "Flexible service packages to fit your budget",
    "Certified and experienced technicians",
    "Rapid response times for critical issues",
    "Transparent pricing with no hidden fees",
    "Scalable solutions that grow with your business"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-12 bg-section-gradient overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={servicesHero} 
            alt="IT Services Team" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-background/40"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <Reveal as="div">
              <Badge variant="secondary" className="mb-4">Our Services</Badge>
            </Reveal>
            <Reveal as="h1" className="text-4xl md:text-5xl font-bold text-foreground mb-6" delayMs={50}>
              Comprehensive IT Solutions for Your Business
            </Reveal>
            <Reveal as="p" className="text-xl text-muted-foreground leading-relaxed mb-8" delayMs={120}>
              From network infrastructure to cybersecurity, we provide the complete range of IT services 
              your business needs to thrive in today's digital landscape.
            </Reveal>
            <Reveal as="div" className="flex flex-col sm:flex-row gap-4 justify-center" delayMs={180}>
              <Button size="lg" asChild>
                <Link to="/contact">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/portfolio">
                  View Our Work
                  <Briefcase className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className={`shadow-card border-0 relative ${service.popular ? 'ring-2 ring-primary' : ''}`}>
                  {service.popular && (
                    <Badge className="absolute -top-3 left-6 bg-primary text-primary-foreground">
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-xl">{service.title}</CardTitle>
                          <div className="flex items-center space-x-2 mt-1">
                            <DollarSign className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium text-primary">{service.pricing}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="mt-3">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">What's Included:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-center space-x-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex space-x-3">
                      <Button className="flex-1" asChild>
                        <Link to="/contact">
                          Get Quote
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="outline" asChild>
                        <Link to="/contact">Learn More</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-12 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Reveal as="h2" className="text-3xl font-bold text-foreground mb-4">Why Choose Our Services?</Reveal>
            <Reveal as="p" className="text-muted-foreground max-w-2xl mx-auto" delayMs={60}>
              We deliver exceptional value through our comprehensive approach to IT service delivery.
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Reveal key={index} as="div" className="flex items-center space-x-3" delayMs={index * 60}>
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-foreground">{benefit}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Reveal as="h2" className="text-3xl font-bold text-foreground mb-4">Our Service Process</Reveal>
            <Reveal as="p" className="text-muted-foreground max-w-2xl mx-auto" delayMs={60}>
              We follow a proven methodology to ensure successful project delivery and ongoing satisfaction.
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", description: "We start with a comprehensive assessment of your current IT infrastructure and business needs." },
              { step: "02", title: "Planning", description: "Our team develops a customized solution plan with clear timelines and deliverables." },
              { step: "03", title: "Implementation", description: "We execute the plan with minimal disruption to your business operations." },
              { step: "04", title: "Support", description: "Ongoing monitoring, maintenance, and support to ensure optimal performance." }
            ].map((process, index) => (
              <Reveal key={index} as="div" className="text-center" delayMs={index * 70}>
                <div className="w-16 h-16 bg-hero-gradient text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{process.title}</h3>
                <p className="text-muted-foreground text-sm">{process.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related Pages */}
      <section className="py-10 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Explore More</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our portfolio of successful projects and innovative solutions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="shadow-card border-0 hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <Briefcase className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-3">Our Portfolio</h3>
                <p className="text-muted-foreground mb-6">
                  See real examples of how we've helped businesses transform their IT infrastructure and achieve their goals.
                </p>
                <Button asChild>
                  <Link to="/portfolio">
                    View Portfolio
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="shadow-card border-0 hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <Lightbulb className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-3">Innovation Hub</h3>
                <p className="text-muted-foreground mb-6">
                  Explore cutting-edge technologies and innovative solutions that we're implementing for tomorrow's challenges.
                </p>
                <Button asChild>
                  <Link to="/innovation">
                    Explore Innovation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-hero-gradient text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-white/90 mb-8">
            Contact us today for a free consultation and customized quote for your IT needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">
                Get Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" asChild>
              <Link to="tel:+15551234567">
                Call (555) 123-4567
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;