import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { 
  Calculator, 
  Clock, 
  CheckCircle, 
  Users, 
  DollarSign,
  Phone,
  Mail,
  MapPin
} from "lucide-react";
import { useSiteConfig } from "@/lib/site-config";
import PageRenderer from "@/components/PageRenderer";

const GetQuote = () => {
  const { config } = useSiteConfig();
  const override = (config.pages || []).find((p) => p.slug === "get-quote" && (p.sections?.length || 0) > 0);
  if (override) return <PageRenderer page={override} />;

  const { toast } = useToast();
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    budget: "",
    timeline: "",
    description: ""
  });

  const services = [
    {
      id: "network",
      name: "Network Setup & Maintenance",
      basePrice: 299,
      description: "Professional network infrastructure design and maintenance"
    },
    {
      id: "software",
      name: "Software Development",
      basePrice: 150,
      description: "Custom software solutions (hourly rate)",
      hourly: true
    },
    {
      id: "cybersecurity",
      name: "Cybersecurity Solutions",
      basePrice: 199,
      description: "Comprehensive security solutions and monitoring"
    },
    {
      id: "cloud",
      name: "Cloud Services",
      basePrice: 249,
      description: "Cloud migration and management services"
    },
    {
      id: "support",
      name: "IT Support",
      basePrice: 99,
      description: "24/7 remote and onsite IT support"
    }
  ];

  const budgetRanges = [
    "Under $5,000",
    "$5,000 - $15,000",
    "$15,000 - $50,000",
    "$50,000 - $100,000",
    "Over $100,000"
  ];

  const timelines = [
    "ASAP (Rush - 20% additional)",
    "Within 1 month",
    "1-3 months",
    "3-6 months",
    "6+ months"
  ];

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const calculateEstimate = () => {
    if (selectedServices.length === 0) return 0;
    
    const total = selectedServices.reduce((sum, serviceId) => {
      const service = services.find(s => s.id === serviceId);
      return sum + (service?.basePrice || 0);
    }, 0);

    // Add rush fee if ASAP timeline selected
    const rushMultiplier = formData.timeline === "ASAP (Rush - 20% additional)" ? 1.2 : 1;
    
    return Math.round(total * rushMultiplier);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedServices.length === 0) {
      toast({
        title: "Please select at least one service",
        description: "Choose the services you're interested in to proceed.",
        variant: "destructive"
      });
      return;
    }

    // Simulate form submission
    toast({
      title: "Quote request submitted!",
      description: "We'll get back to you within 24 hours with a detailed proposal.",
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      budget: "",
      timeline: "",
      description: ""
    });
    setSelectedServices([]);
  };

  const estimate = calculateEstimate();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-4">Get Quote</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Get Your Custom IT Solution Quote
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Tell us about your needs and get a detailed quote for your IT project. 
              Our expert team will provide a comprehensive proposal within 24 hours.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Quote Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-card border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calculator className="h-5 w-5 text-primary" />
                    <span>Project Details</span>
                  </CardTitle>
                  <CardDescription>
                    Provide your project requirements to receive an accurate quote
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Full Name *
                        </label>
                        <Input
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Company Name
                        </label>
                        <Input
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Your Company"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Email Address *
                        </label>
                        <Input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Phone Number
                        </label>
                        <Input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>

                    {/* Service Selection */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-4">
                        Select Services *
                      </label>
                      <div className="grid grid-cols-1 gap-3">
                        {services.map((service) => (
                          <div 
                            key={service.id} 
                            className="flex items-start space-x-3 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                          >
                            <Checkbox
                              id={service.id}
                              checked={selectedServices.includes(service.id)}
                              onCheckedChange={() => handleServiceToggle(service.id)}
                            />
                            <div className="flex-1">
                              <label 
                                htmlFor={service.id}
                                className="block font-medium text-foreground cursor-pointer"
                              >
                                {service.name}
                              </label>
                              <p className="text-sm text-muted-foreground mt-1">
                                {service.description}
                              </p>
                              <p className="text-sm font-semibold text-primary mt-2">
                                Starting at ${service.basePrice}{service.hourly ? "/hour" : "/month"}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Budget and Timeline */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Budget Range
                        </label>
                        <Select value={formData.budget} onValueChange={(value) => setFormData({ ...formData, budget: value })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select budget range" />
                          </SelectTrigger>
                          <SelectContent>
                            {budgetRanges.map((range) => (
                              <SelectItem key={range} value={range}>
                                {range}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text sm font-medium text-foreground mb-2">
                          Timeline
                        </label>
                        <Select value={formData.timeline} onValueChange={(value) => setFormData({ ...formData, timeline: value })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select timeline" />
                          </SelectTrigger>
                          <SelectContent>
                            {timelines.map((timeline) => (
                              <SelectItem key={timeline} value={timeline}>
                                {timeline}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Project Description */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Project Description
                      </label>
                      <Textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Please describe your project requirements, current challenges, and any specific goals you'd like to achieve..."
                        rows={4}
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      Submit Quote Request
                      <Calculator className="ml-2 h-5 w-5" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Quote Summary & Contact Info */}
            <div className="space-y-6">
              {/* Estimate Card */}
              <Card className="shadow-card border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <DollarSign className="h-5 w-5 text-primary" />
                    <span>Estimate</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedServices.length > 0 ? (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        {selectedServices.map(serviceId => {
                          const service = services.find(s => s.id === serviceId);
                          return (
                            <div key={serviceId} className="flex justify-between text-sm">
                              <span className="text-muted-foreground">{service?.name}</span>
                              <span className="font-medium">
                                ${service?.basePrice}{service?.hourly ? "/hr" : "/mo"}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      
                      {formData.timeline === "ASAP (Rush - 20% additional)" && (
                        <div className="flex justify-between text-sm border-t pt-2">
                          <span className="text-muted-foreground">Rush Fee (20%)</span>
                          <span className="font-medium text-primary">+20%</span>
                        </div>
                      )}
                      
                      <div className="border-t pt-4">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-foreground">Estimated Monthly:</span>
                          <span className="text-2xl font-bold text-primary">${estimate.toLocaleString()}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                          * This is a preliminary estimate. Final pricing may vary based on specific requirements.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">
                      Select services to see estimate
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Process Timeline */}
              <Card className="shadow-card border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <span>What Happens Next?</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { step: "1", title: "Quote Review", time: "Within 2 hours", desc: "We'll review your requirements" },
                      { step: "2", title: "Detailed Proposal", time: "Within 24 hours", desc: "Receive comprehensive proposal" },
                      { step: "3", title: "Consultation", time: "Within 48 hours", desc: "Free consultation call" },
                      { step: "4", title: "Project Start", time: "1-5 days", desc: "Begin implementation" }
                    ].map((item, index) => (
                      <div key={index} className="flex space-x-3">
                        <div className="w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold">
                          {item.step}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{item.title}</p>
                          <p className="text-xs text-primary">{item.time}</p>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card className="shadow-card border-0">
                <CardHeader>
                  <CardTitle>Need Help?</CardTitle>
                  <CardDescription>
                    Get in touch with our team directly
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-primary" />
                    <span className="text-sm">(555) 123-4567</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-4 w-4 text-primary" />
                    <span className="text-sm">quotes@techsolutions.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-sm">Available nationwide</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetQuote;