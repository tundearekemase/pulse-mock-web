import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass-effect border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2" data-testid="link-home">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.638 14.904c-1.602 6.43-8.113 10.34-14.542 8.736C2.67 22.05-1.244 15.525.362 9.105 1.962 2.67 8.475-1.243 14.9.358c6.43 1.605 10.342 8.115 8.738 14.546z"/>
                <path d="M17.808 11.523c.249-1.664-.518-2.56-1.399-3.155l.569-2.281-1.388-.346-.554 2.22c-.365-.091-.74-.177-1.113-.262l.558-2.237-1.387-.346-.569 2.281c-.302-.069-.598-.138-.887-.21l.002-.007-1.914-.478-.369 1.482s1.027.235 1.005.25c.561.14.662.51.645.804l-.646 2.59c.039.01.089.024.145.046-.047-.012-.096-.024-.145-.036l-.906 3.63c-.069.17-.244.425-.638.329.014.02-1.006-.251-1.006-.251l-.688 1.588 1.806.45c.336.084.666.172.99.257l-.576 2.31 1.387.346.569-2.281c.379.103.747.198 1.107.286l-.567 2.272 1.388.346.576-2.307c2.373.449 4.158.268 4.906-1.882.603-1.73-.03-2.728-1.278-3.38.909-.21 1.593-.809 1.776-2.045zm-3.177 4.456c-.43 1.727-3.338.794-4.281.56l.764-3.058c.943.235 3.964.7 3.517 2.498zm.43-4.485c-.392 1.57-2.814.773-3.598.577l.692-2.775c.784.196 3.319.56 2.906 2.198z"/>
              </svg>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              BitGenZ
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            {location === "/" ? (
              <>
                <button 
                  onClick={() => scrollToSection('home')} 
                  className="text-foreground hover:text-primary transition-colors"
                  data-testid="button-nav-home"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('trends')} 
                  className="text-foreground hover:text-primary transition-colors"
                  data-testid="button-nav-trends"
                >
                  Trends
                </button>
                <button 
                  onClick={() => scrollToSection('adoption')} 
                  className="text-foreground hover:text-primary transition-colors"
                  data-testid="button-nav-adoption"
                >
                  Adoption
                </button>
              </>
            ) : (
              <>
                <Link href="/" className="text-foreground hover:text-primary transition-colors">
                  Home
                </Link>
                <Link href="/" className="text-foreground hover:text-primary transition-colors">
                  Trends
                </Link>
                <Link href="/" className="text-foreground hover:text-primary transition-colors">
                  Adoption
                </Link>
              </>
            )}
            <Button 
              asChild
              className="bg-gradient-to-r from-primary to-secondary px-6 py-2 rounded-lg text-white font-semibold hover:from-purple-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 neon-glow"
              data-testid="button-contact-us"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
          
          <div className="md:hidden">
            <button 
              onClick={toggleMobileMenu} 
              className="text-foreground hover:text-primary"
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-effect border-t border-border">
          <div className="px-4 py-2 space-y-2">
            {location === "/" ? (
              <>
                <button 
                  onClick={() => scrollToSection('home')} 
                  className="block text-foreground hover:text-primary transition-colors py-2 w-full text-left"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('trends')} 
                  className="block text-foreground hover:text-primary transition-colors py-2 w-full text-left"
                >
                  Trends
                </button>
                <button 
                  onClick={() => scrollToSection('adoption')} 
                  className="block text-foreground hover:text-primary transition-colors py-2 w-full text-left"
                >
                  Adoption
                </button>
              </>
            ) : (
              <>
                <Link href="/" className="block text-foreground hover:text-primary transition-colors py-2">
                  Home
                </Link>
                <Link href="/" className="block text-foreground hover:text-primary transition-colors py-2">
                  Trends
                </Link>
                <Link href="/" className="block text-foreground hover:text-primary transition-colors py-2">
                  Adoption
                </Link>
              </>
            )}
            <Link 
              href="/contact"
              className="block w-full bg-gradient-to-r from-primary to-secondary px-6 py-2 rounded-lg text-white font-semibold mt-2 text-center"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
