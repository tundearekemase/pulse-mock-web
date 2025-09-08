import { Link } from "wouter";
import BitcoinPrice from "./bitcoin-price";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToTrends = () => {
    const element = document.getElementById('trends');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-accent/20 to-primary/20 rounded-full blur-xl animate-float" style={{animationDelay: '-2s'}}></div>
        <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-gradient-to-r from-secondary/20 to-accent/20 rounded-full blur-xl animate-float" style={{animationDelay: '-4s'}}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <BitcoinPrice />

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-tight">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              The Future of
            </span><br />
            <span className="text-white">Bitcoin is Here</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Experience cutting-edge Bitcoin trends, real-time market insights, and the next generation of digital finance. Join 65 million Americans already embracing crypto.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button 
              onClick={scrollToTrends}
              className="bg-gradient-to-r from-primary to-secondary px-8 py-4 rounded-xl text-white font-bold text-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 neon-glow"
              data-testid="button-explore-trends"
            >
              Explore Trends
            </Button>
            <Button 
              asChild
              variant="outline"
              className="glass-effect px-8 py-4 rounded-xl text-white font-semibold text-lg border border-primary/30 hover:border-primary/60 transition-all duration-300 transform hover:scale-105"
              data-testid="button-get-connected"
            >
              <Link href="/contact">Get Connected</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
            <div className="glass-effect rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-primary" data-testid="text-stat-etf">$52B+</div>
              <div className="text-muted-foreground">ETF Inflows</div>
            </div>
            <div className="glass-effect rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-secondary" data-testid="text-stat-owners">65M+</div>
              <div className="text-muted-foreground">US Crypto Owners</div>
            </div>
            <div className="glass-effect rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-accent" data-testid="text-stat-target">$250K</div>
              <div className="text-muted-foreground">2025 Target</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
