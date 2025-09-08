import { TrendingUp } from "lucide-react";

export default function TrendsSection() {
  return (
    <section id="trends" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">2025 Bitcoin</span> Trends
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the cutting-edge developments shaping Bitcoin's future
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Trend Card 1 */}
          <div className="glass-effect rounded-2xl p-8 hover:scale-105 transition-all duration-300">
            <img 
              src="https://images.unsplash.com/photo-1640340434855-6084b1f4901c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
              alt="Modern cryptocurrency trading setup with multiple monitors displaying Bitcoin charts" 
              className="rounded-xl w-full h-48 object-cover mb-6" 
            />
            <h3 className="text-2xl font-bold text-white mb-4">Institutional Adoption Surge</h3>
            <p className="text-muted-foreground mb-4">
              Bitcoin ETFs have accumulated over $52 billion in net inflows, with insurance companies and pension funds beginning pilot programs.
            </p>
            <div className="flex items-center space-x-2 text-primary">
              <TrendingUp className="w-5 h-5" />
              <span className="font-semibold" data-testid="text-institutional-growth">Growing 300% YoY</span>
            </div>
          </div>

          {/* Trend Card 2 */}
          <div className="glass-effect rounded-2xl p-8 hover:scale-105 transition-all duration-300">
            <img 
              src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
              alt="Young professionals working with cryptocurrency and blockchain technology" 
              className="rounded-xl w-full h-48 object-cover mb-6" 
            />
            <h3 className="text-2xl font-bold text-white mb-4">Gen Z Leading Adoption</h3>
            <p className="text-muted-foreground mb-4">
              67% of Americans are now familiar with crypto, with Gen Z driving mainstream adoption through social platforms and digital-first financial services.
            </p>
            <div className="flex items-center space-x-2 text-secondary">
              <TrendingUp className="w-5 h-5" />
              <span className="font-semibold" data-testid="text-genz-leading">Leading Demographics</span>
            </div>
          </div>
        </div>

        {/* Price Prediction Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-effect rounded-xl p-6 text-center border border-primary/30">
            <div className="text-3xl font-bold text-primary mb-2" data-testid="text-conservative-target">$150K</div>
            <div className="text-white font-semibold mb-1">Conservative Target</div>
            <div className="text-muted-foreground text-sm">Q4 2025</div>
          </div>
          <div className="glass-effect rounded-xl p-6 text-center border border-secondary/30 neon-glow">
            <div className="text-3xl font-bold text-secondary mb-2" data-testid="text-galaxy-target">$185K</div>
            <div className="text-white font-semibold mb-1">Galaxy Digital</div>
            <div className="text-muted-foreground text-sm">End of 2025</div>
          </div>
          <div className="glass-effect rounded-xl p-6 text-center border border-accent/30">
            <div className="text-3xl font-bold text-accent mb-2" data-testid="text-bullish-target">$250K</div>
            <div className="text-white font-semibold mb-1">Bullish Target</div>
            <div className="text-muted-foreground text-sm">Nexo Forecast</div>
          </div>
        </div>
      </div>
    </section>
  );
}
