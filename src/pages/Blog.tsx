import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight, Clock, Tag } from "lucide-react";
import { useSiteConfig } from "@/lib/site-config";
import PageRenderer from "@/components/PageRenderer";
import Reveal from "@/components/ui/reveal";
import TiltCard from "@/components/ui/tilt-card";

const Blog = () => {
  const { config } = useSiteConfig();
  const override = (config.pages || []).find((p) => p.slug === "blog" && (p.sections?.length || 0) > 0);
  if (override) return <PageRenderer page={override} />;

  const featuredPost = {
    id: 1,
    title: "The Future of Cybersecurity: AI-Powered Threat Detection",
    excerpt: "Explore how artificial intelligence is revolutionizing cybersecurity with advanced threat detection and response capabilities.",
    content: "As cyber threats become increasingly sophisticated, traditional security measures are no longer sufficient...",
    author: "Dr. Sarah Mitchell",
    date: "2024-01-15",
    readTime: "8 min read",
    category: "Cybersecurity",
    tags: ["AI", "Cybersecurity", "Machine Learning", "Threat Detection"],
    image: "/placeholder.svg",
    featured: true
  };

  const blogPosts = [
    {
      id: 2,
      title: "Cloud Migration Best Practices for Small Businesses",
      excerpt: "A comprehensive guide to successfully migrating your business to the cloud without disrupting operations.",
      author: "Mark Rodriguez",
      date: "2024-01-12",
      readTime: "6 min read",
      category: "Cloud Computing",
      tags: ["Cloud Migration", "AWS", "Small Business"],
      image: "/placeholder.svg"
    },
    {
      id: 3,
      title: "Network Security Fundamentals Every Business Should Know",
      excerpt: "Essential network security practices to protect your business from common cyber threats and vulnerabilities.",
      author: "Jennifer Wong",
      date: "2024-01-10",
      readTime: "5 min read",
      category: "Network Security",
      tags: ["Network", "Security", "Firewall", "VPN"],
      image: "/placeholder.svg"
    },
    {
      id: 4,
      title: "Maximizing ROI with Modern IT Infrastructure",
      excerpt: "Learn how to optimize your IT investments and achieve better returns through strategic infrastructure planning.",
      author: "David Thompson",
      date: "2024-01-08",
      readTime: "7 min read",
      category: "IT Strategy",
      tags: ["ROI", "Infrastructure", "Planning", "Investment"],
      image: "/placeholder.svg"
    },
    {
      id: 5,
      title: "Remote Work Technology: Essential Tools for 2024",
      excerpt: "Discover the latest tools and technologies that are shaping the future of remote work and collaboration.",
      author: "Lisa Chen",
      date: "2024-01-05",
      readTime: "4 min read",
      category: "Remote Work",
      tags: ["Remote Work", "Collaboration", "Productivity", "Tools"],
      image: "/placeholder.svg"
    },
    {
      id: 6,
      title: "Data Backup Strategies: Protecting Your Business Assets",
      excerpt: "Comprehensive backup strategies to ensure your critical business data is always protected and recoverable.",
      author: "Michael Brown",
      date: "2024-01-03",
      readTime: "6 min read",
      category: "Data Management",
      tags: ["Backup", "Data Protection", "Disaster Recovery"],
      image: "/placeholder.svg"
    },
    {
      id: 7,
      title: "Software Development Trends Shaping Business Applications",
      excerpt: "Explore the latest trends in software development that are transforming how businesses build applications.",
      author: "Emma Johnson",
      date: "2024-01-01",
      readTime: "8 min read",
      category: "Software Development",
      tags: ["Development", "Trends", "Applications", "Innovation"],
      image: "/placeholder.svg"
    }
  ];

  const categories = [
    "All",
    "Cybersecurity",
    "Cloud Computing",
    "Network Security",
    "IT Strategy",
    "Remote Work",
    "Data Management",
    "Software Development"
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <Reveal as="div">
              <Badge variant="secondary" className="mb-4">Tech Insights</Badge>
            </Reveal>
            <Reveal as="h1" className="text-4xl md:text-5xl font-bold text-foreground mb-6" delayMs={50}>
              IT Insights & Industry News
            </Reveal>
            <Reveal as="p" className="text-xl text-muted-foreground leading-relaxed" delayMs={120}>
              Stay informed with the latest trends, best practices, and insights from the world of technology. 
              Our expert team shares valuable knowledge to help your business thrive.
            </Reveal>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-8">Featured Article</h2>
            <Reveal as="div">
            <TiltCard className="rounded-xl">
            <Card className="shadow-card border-0 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="aspect-video lg:aspect-auto relative">
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                    Featured
                  </Badge>
                </div>
                <div className="p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <Badge variant="outline">{featuredPost.category}</Badge>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(featuredPost.date)}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-foreground mb-4">{featuredPost.title}</h3>
                  <p className="text-muted-foreground mb-6">{featuredPost.excerpt}</p>
                  
                  <div className="flex items-center space-x-2 mb-6">
                    <User className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">{featuredPost.author}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredPost.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        <Tag className="h-3 w-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button className="w-full" asChild>
                    <Link to="/contact">
                      Read Full Article
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
            </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button key={category} variant="outline" size="sm">
                {category}
              </Button>
            ))}
          </div>

          {/* Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, idx) => (
              <Reveal key={post.id} as="div" delayMs={idx * 70}>
              <TiltCard className="rounded-xl">
              <Card className="shadow-card border-0 overflow-hidden">
                <div className="aspect-video bg-muted relative">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-xs">{post.category}</Badge>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight">{post.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <User className="h-3 w-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-3 w-3" />
                      <span>{formatDate(post.date)}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {post.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {post.tags.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{post.tags.length - 2}
                      </Badge>
                    )}
                  </div>
                  
                  <Button size="sm" variant="outline" className="w-full" asChild>
                    <Link to="/contact">
                      Read More
                      <ArrowRight className="ml-2 h-3 w-3" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
              </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">Stay Updated</h2>
          <p className="text-muted-foreground mb-8">
            Subscribe to our newsletter and never miss the latest IT insights, tips, and industry news.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button>Subscribe</Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-hero-gradient text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Need Expert IT Guidance?</h2>
          <p className="text-xl text-white/90 mb-8">
            Our team of experts is ready to help you implement the strategies and solutions discussed in our articles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">
                Get Expert Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              View Our Services
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;