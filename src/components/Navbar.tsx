import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { useSiteConfig } from "@/lib/site-config";
import { useAuth } from "@/lib/auth";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [secretClicks, setSecretClicks] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const { config } = useSiteConfig();
  const { currentUser, logout, hasPermission } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = config.navLinks;
  const blogItems = config.blogLinks;

  const isActive = (href: string) => location.pathname === href;

  const onSecretAreaClick = () => {
    const next = secretClicks + 1;
    setSecretClicks(next);
    if (next >= 3) {
      setSecretClicks(0);
      try { sessionStorage.setItem('login_access_granted', '1'); } catch {}
      navigate('/login?redirect=/admin');
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? "bg-gradient-to-r from-black/95 via-black/90 to-black/95 backdrop-blur-xl border-b border-primary/20 shadow-2xl shadow-primary/10" 
        : "bg-gradient-to-r from-background/95 via-background/90 to-background/95 backdrop-blur-md border-b border-border/50"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className={`group flex items-center space-x-3 transition-all duration-500 ${
            isScrolled ? "scale-95" : "scale-100"
          }`}>
            <div className={`relative w-10 h-10 bg-gradient-to-br from-primary via-primary/80 to-primary/60 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:rotate-12 ${
              isScrolled ? "shadow-xl shadow-primary/40 glow-effect" : "shadow-lg shadow-primary/20"
            }`}>
              {config.logoUrl ? (
                <img src={config.logoUrl} alt={config.siteName} />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl"></div>
            </div>
            <div className="flex flex-col">
              <span onClick={onSecretAreaClick} className={`text-xl font-bold bg-gradient-to-r bg-clip-text text-transparent transition-all duration-500 ${
                isScrolled 
                  ? "from-white via-primary/90 to-white" 
                  : "from-foreground via-primary to-foreground"
              }`}>{config.siteName}</span>
              <span className={`text-xs font-medium transition-all duration-300 ${
                isScrolled ? "text-primary/80" : "text-muted-foreground"
              }`}>Future Tech</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`group px-4 py-2 text-sm font-medium transition-all duration-500 relative overflow-hidden rounded-full ${
                  isActive(item.href)
                    ? "text-white bg-primary/20 backdrop-blur-sm"
                    : isScrolled 
                      ? "text-white/90 hover:text-white hover:bg-white/10" 
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <span className="relative z-10">{item.name}</span>
                <div className={`absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0 opacity-0 group-hover:opacity-100 transition-all duration-500 ${
                  isActive(item.href) ? "opacity-100" : ""
                }`}></div>
                <div className={`absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent transition-all duration-500 group-hover:w-full group-hover:left-0 ${
                  isActive(item.href) ? "w-full left-0" : ""
                }`}></div>
              </Link>
            ))}

            {/* Blog Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className={`group px-4 py-2 text-sm font-medium transition-all duration-500 relative overflow-hidden rounded-full flex items-center gap-1 ${
                blogItems.some(item => isActive(item.href))
                  ? "text-white bg-primary/20 backdrop-blur-sm"
                  : isScrolled 
                    ? "text-white/90 hover:text-white hover:bg-white/10" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}>
                <span className="relative z-10">Blog</span>
                <ChevronDown className="w-3 h-3 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                <div className={`absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0 opacity-0 group-hover:opacity-100 transition-all duration-500 ${
                  blogItems.some(item => isActive(item.href)) ? "opacity-100" : ""
                }`}></div>
                <div className={`absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent transition-all duration-500 group-hover:w-full group-hover:left-0 ${
                  blogItems.some(item => isActive(item.href)) ? "w-full left-0" : ""
                }`}></div>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="z-50 bg-background border border-border shadow-2xl backdrop-blur-xl">
                {blogItems.map((item) => (
                  <DropdownMenuItem key={item.name} asChild>
                    <Link
                      to={item.href}
                      className={`w-full px-3 py-2 text-sm transition-colors ${
                        isActive(item.href)
                          ? "text-primary bg-primary/10"
                          : "text-foreground hover:text-primary hover:bg-muted"
                      }`}
                    >
                      {item.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link to="/get-quote" className="ml-6">
              <Button size="sm" className={`group bg-gradient-to-r from-primary via-primary/90 to-primary hover:from-primary/90 hover:via-primary hover:to-primary/90 transition-all duration-500 shadow-lg hover:shadow-xl hover:shadow-primary/25 ${
                isScrolled ? "shadow-xl shadow-primary/20 scale-105" : ""
              }`}>
                <span className="mr-2">Get Quote</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Link>

            {currentUser ? (
              <div className="flex items-center gap-2 ml-3">
                {hasPermission("manageSettings") && (
                  <Link to="/admin">
                    <Button variant="outline" size="sm">Admin</Button>
                  </Link>
                )}
                <Button variant="ghost" size="sm" onClick={logout}>Logout</Button>
              </div>
            ) : null}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    isActive(item.href)
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Blog Items in Mobile */}
              <div className="ml-4">
                <div className="text-sm font-medium text-muted-foreground px-3 py-1">Blog</div>
                {blogItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                      isActive(item.href)
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="px-3 py-2">
                <Link to="/get-quote">
                  <Button size="sm" className="w-full bg-gradient-to-r from-primary to-primary/80">
                    <span className="mr-2">Get Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;