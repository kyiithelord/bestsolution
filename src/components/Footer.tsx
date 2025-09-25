import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";
import { useSiteConfig } from "@/lib/site-config";

const Footer = () => {
  const { config } = useSiteConfig();
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10">
                {config.logoUrl ? <img src={config.logoUrl} alt={`${config.siteName}.logo`} /> : null}
              </div>
              <span className="text-xl font-bold text-foreground">{config.siteName}</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Providing comprehensive IT solutions to help your business thrive in the digital age.
            </p>
            <div className="flex space-x-4">
              {config.footer.social.linkedin && (
                <a href={config.footer.social.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                </a>
              )}
              {config.footer.social.twitter && (
                <a href={config.footer.social.twitter} target="_blank" rel="noreferrer">
                  <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                </a>
              )}
              {config.footer.social.facebook && (
                <a href={config.footer.social.facebook} target="_blank" rel="noreferrer">
                  <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {config.footer.quickLinks.map((l) => (
                <li key={l.name}><Link to={l.href} className="text-muted-foreground hover:text-primary transition-colors">{l.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Services</h3>
            <ul className="space-y-2">
              <li><span className="text-muted-foreground">Network Setup</span></li>
              <li><span className="text-muted-foreground">Software Development</span></li>
              <li><span className="text-muted-foreground">Cybersecurity</span></li>
              <li><span className="text-muted-foreground">Cloud Services</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground text-sm">{config.footer.contact.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground text-sm">{config.footer.contact.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground text-sm">{config.footer.contact.address}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 text-center">
          <p className="text-muted-foreground text-sm">
            © 2025 {config.siteName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;