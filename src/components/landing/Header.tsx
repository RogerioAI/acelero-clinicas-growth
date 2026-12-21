import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "@/assets/logo-acelero-header.png";
import { getWhatsAppLink } from "@/config/contact";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navigation = [
    { name: "Início", href: "#hero", type: "scroll" },
    { name: "Soluções", href: "#solutions", type: "scroll" },
    { name: "Método", href: "#method", type: "scroll" },
    { name: "Clínicas", href: "/clinicas", type: "route" },
    { name: "Sobre", href: "/sobre", type: "route" },
    { name: "Blog", href: "/blog", type: "route" },
  ];

  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavigation = (item: typeof navigation[0]) => {
    if (item.type === "route") navigate(item.href);
    else if (location.pathname === "/" && location.hash === item.href) {
      document.getElementById(item.href.slice(1))?.scrollIntoView({ behavior: "smooth" });
    } else navigate(`/${item.href}`);
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-primary-foreground/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 relative group">
            <div className="absolute inset-0 bg-primary-foreground/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <img 
              src={logo} 
              alt="Acelero" 
              width={160}
              height={56}
              loading="eager"
              className="h-10 md:h-14 w-auto relative z-10 transition-all duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item)}
                className="text-primary-foreground hover:text-cyan transition-colors font-medium"
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button 
              variant="cyan" 
              size="default"
              onClick={() => window.open(getWhatsAppLink("Quero falar com o time da Acelero"), '_blank')}
            >
              Falar com o time
          </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-primary-foreground p-2"
            aria-label="Menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-primary-foreground/10 max-h-[calc(100vh-4rem)] overflow-y-auto">
            <nav id="mobile-navigation" className="flex flex-col gap-4 px-2">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item)}
                  className="text-primary-foreground hover:text-cyan transition-colors font-medium text-left py-2 touch-manipulation"
                >
                  {item.name}
                </button>
              ))}
              <Button 
                variant="cyan" 
                size="default" 
                className="mt-2 touch-manipulation"
                onClick={() => window.open(getWhatsAppLink("Quero falar com o time da Acelero"), '_blank')}
              >
                Falar com o time
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
