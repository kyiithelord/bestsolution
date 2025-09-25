import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link, Navigate } from "react-router-dom";
import ParticleBackground from "@/components/ui/particle-background";
// import FloatingCard from "@/components/ui/floating-card";
import AnimatedButton from "@/components/ui/animated-button";
// import EventCard from "@/components/EventCard";
// import { mockEvents } from "@/data/events";
import { 
  Shield, 
  Cloud, 
  Code, 
  Network, 
  HeadphonesIcon,
  ArrowRight,
  CheckCircle,
  Star
} from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import servicesImage from "@/assets/services-image.jpg";
import { useAuth } from "@/lib/auth";
import { useSiteConfig } from "@/lib/site-config";
import PageRenderer from "@/components/PageRenderer";
import Reveal from "@/components/ui/reveal";
import Counter from "@/components/ui/counter";
import TiltCard from "@/components/ui/tilt-card";
import LogoMarquee from "@/components/ui/logo-marquee";
import ParallaxAccent from "@/components/ui/parallax-accent";

const Home = () => {
  const { isSetupNeeded } = useAuth();
  // Default admin is seeded on first load; do not redirect to login
  const { config } = useSiteConfig();
  const override = (config.pages || []).find((p) => p.slug === "home" && (p.sections?.length || 0) > 0);
  if (override) return <PageRenderer page={override} />;

  const services = [
    {
      icon: Network,
      title: "Network Setup & Maintenance",
      description: "Professional network infrastructure design, installation, and ongoing maintenance services."
    },
    {
      icon: Code,
      title: "Software Development",
      description: "Custom software solutions tailored to your business needs and requirements."
    },
    {
      icon: Shield,
      title: "Cybersecurity Solutions",
      description: "Comprehensive security solutions to protect your business from digital threats."
    },
    {
      icon: Cloud,
      title: "Cloud Services",
      description: "Cloud migration, management, and optimization services for modern businesses."
    },
    {
      icon: HeadphonesIcon,
      title: "IT Support",
      description: "24/7 remote and onsite IT support to keep your business running smoothly."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, Digital Marketing Agency",
      content: "TechSolutions transformed our IT infrastructure. Their expertise and support have been invaluable to our growth.",
      rating: 5
    },
    {
      name: "Mike Chen",
      role: "CTO, StartupTech",
      content: "Outstanding cybersecurity implementation. We feel completely secure knowing our data is protected.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Operations Manager, RetailCorp",
      content: "Their 24/7 support team is incredibly responsive. Any IT issues are resolved quickly and professionally.",
      rating: 5
    }
  ];

  const benefits = [
    "Expert IT professionals with 10+ years experience",
    "24/7 technical support and monitoring",
    "Customized solutions for your business needs",
    "Competitive pricing with transparent costs"
  ];

  // const featuredEvents = mockEvents.filter(event => event.featured).slice(0, 3);

  return (
    <div className="min-h-screen relative">
      <ParticleBackground />
      
      {/* Hero Section */}
      <section className="relative bg-hero-gradient text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        {/* Decorative parallax accents */}
        <ParallaxAccent className="-top-24 -left-24" />
        <ParallaxAccent className="top-1/3 -right-24" color="hsl(var(--accent) / 0.18)" strength={30} />
        <div className="relative container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Reveal as="div" direction="down" className="inline-block">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  Professional IT Services
                </Badge>
              </Reveal>
              <Reveal as="h1" className="text-4xl md:text-6xl font-bold leading-tight" delayMs={50}>
                Your Trusted IT Solutions Partner
              </Reveal>
              <Reveal as="p" className="text-xl text-white/90 leading-relaxed max-w-2xl" delayMs={120}>
                Comprehensive IT services to drive your business forward. From network setup to cybersecurity, 
                we provide the expertise you need to succeed in the digital world.
              </Reveal>
              <Reveal as="div" className="flex flex-col sm:flex-row gap-4" delayMs={180}>
                <Link to="/contact">
                  <AnimatedButton size="lg" variant="secondary" shimmer magnetic>
                    Get Free Consultation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </AnimatedButton>
                </Link>
                <Link to="/events">
                  <AnimatedButton size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary" glow>
                    View Events
                  </AnimatedButton>
                </Link>
              </Reveal>
            </div>
            <div className="relative">
              <Reveal as="div" className="relative rounded-2xl overflow-hidden shadow-elegant" delayMs={80}>
                <img 
                  src={heroImage} 
                  alt="Professional IT team" 
                  className="w-full aspect-[16/10] md:aspect-[16/9] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </Reveal>
              <Reveal as="div" className="absolute -bottom-6 left-0 sm:-left-6 bg-white text-primary p-4 rounded-xl shadow-card" delayMs={220}>
                <div className="text-2xl font-bold">150+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-16 bg-section-gradient">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <Reveal as="div" delayMs={0}>
              <div className="space-y-1">
                <Counter value={150} className="text-4xl font-bold text-foreground" suffix="+" />
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
            </Reveal>
            <Reveal as="div" delayMs={60}>
              <div className="space-y-1">
                <Counter value={320} className="text-4xl font-bold text-foreground" suffix="+" />
                <div className="text-sm text-muted-foreground">Projects Delivered</div>
              </div>
            </Reveal>
            <Reveal as="div" delayMs={120}>
              <div className="space-y-1">
                <Counter value={24} className="text-4xl font-bold text-foreground" suffix="/7" />
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </Reveal>
            <Reveal as="div" delayMs={180}>
              <div className="space-y-1">
                <Counter value={10} className="text-4xl font-bold text-foreground" suffix="+" />
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-section-gradient">
        <div className="container">
          <div className="text-center mb-12">
            <Reveal as="h2" className="text-3xl font-bold text-foreground mb-4">Why Choose TechSolutions?</Reveal>
            <Reveal as="p" className="text-muted-foreground max-w-2xl mx-auto" delayMs={80}>
              We combine technical expertise with exceptional service to deliver IT solutions that drive real business results.
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <Reveal key={index} as="div" className="flex items-center space-x-3" delayMs={index * 60}>
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-foreground">{benefit}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Reveal as="h2" className="text-3xl font-bold text-foreground mb-6">
                Comprehensive IT Services for Modern Businesses
              </Reveal>
              <Reveal as="p" className="text-muted-foreground mb-8 leading-relaxed" delayMs={60}>
                From network infrastructure to cybersecurity, we offer a complete range of IT services 
                designed to streamline your operations and protect your digital assets.
              </Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {services.slice(0, 4).map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <Reveal key={index} as="div" className="space-y-3" delayMs={index * 70}>
                      <Icon className="h-8 w-8 text-primary" />
                      <h3 className="font-semibold text-foreground">{service.title}</h3>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                    </Reveal>
                  );
                })}
              </div>
              <Reveal as="div" delayMs={220}>
                <Link to="/services">
                  <Button className="mt-8">
                    View All Services
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </Reveal>
            </div>
            <div className="relative">
              <Reveal as="div" className="rounded-2xl shadow-elegant overflow-hidden" delayMs={100}>
                <img 
                  src={servicesImage} 
                  alt="IT Services" 
                  className="w-full aspect-[4/3] md:aspect-[16/10] object-cover"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-section-gradient">
        <div className="container">
          <div className="text-center mb-12">
            <Reveal as="h2" className="text-3xl font-bold text-foreground mb-4">What Our Clients Say</Reveal>
            <Reveal as="p" className="text-muted-foreground max-w-2xl mx-auto" delayMs={80}>
              Hear from businesses that trust us to manage their IT needs.
            </Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1,2,3].map((i, idx) => (
              <Reveal key={i} as="div" delayMs={idx * 90}>
                <TiltCard className="rounded-2xl">
                  <Card className="shadow-card">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Star className="w-5 h-5 text-yellow-500" />
                        Excellent Service
                      </CardTitle>
                      <CardDescription>Top-notch IT support and solutions.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Their team is highly professional and responsive. They helped us optimize our infrastructure.
                      </p>
                    </CardContent>
                  </Card>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;