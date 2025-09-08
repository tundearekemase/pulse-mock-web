import { Link } from "wouter";
import { Building, DollarSign, BarChart3, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdoptionSection() {
  const scrollToTrends = () => {
    const element = document.getElementById('trends');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="adoption" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Global <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">Bitcoin Adoption</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-world adoption is accelerating faster than ever before
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-8">
            <div className="glass-effect rounded-xl p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
                  <Building className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Corporate Treasury</h3>
                  <p className="text-muted-foreground">Major corporations adding Bitcoin to balance sheets</p>
                </div>
              </div>
              <div className="text-2xl font-bold text-primary" data-testid="text-market-dominance">54%</div>
              <div className="text-muted-foreground">Market dominance in $3.7T crypto market</div>
            </div>

            <div className="glass-effect rounded-xl p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-secondary to-accent rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Stablecoin Growth</h3>
                  <p className="text-muted-foreground">Daily settlement volumes projected</p>
                </div>
              </div>
              <div className="text-2xl font-bold text-secondary" data-testid="text-settlement-target">$300B</div>
              <div className="text-muted-foreground">Daily settlement target</div>
            </div>

            <div className="glass-effect rounded-xl p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">DeFi Expansion</h3>
                  <p className="text-muted-foreground">DEX trading volumes expected</p>
                </div>
              </div>
              <div className="text-2xl font-bold text-accent" data-testid="text-trading-volume">$4T</div>
              <div className="text-muted-foreground">2025 trading volume target</div>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Modern digital finance workspace with Bitcoin and blockchain technology" 
              className="rounded-2xl shadow-2xl w-full" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent rounded-2xl"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="glass-effect rounded-lg p-4">
                <div className="text-white font-bold text-lg mb-2">Trump Administration Impact</div>
                <div className="text-muted-foreground text-sm">60% expect crypto values to rise under new administration</div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="glass-effect rounded-2xl p-8 text-center neon-glow">
          <h3 className="text-3xl font-bold text-white mb-4">Ready to Join the Revolution?</h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect with us to learn more about Bitcoin adoption strategies and cutting-edge market insights
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button 
              asChild
              className="bg-gradient-to-r from-primary to-secondary px-8 py-4 rounded-xl text-white font-bold text-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 neon-glow"
              data-testid="button-get-started"
            >
              <Link href="/contact">Get Started Today</Link>
            </Button>
            <Button 
              onClick={scrollToTrends}
              variant="outline"
              className="glass-effect px-8 py-4 rounded-xl text-white font-semibold text-lg border border-secondary/30 hover:border-secondary/60 transition-all duration-300 transform hover:scale-105"
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
