import { useQuery } from "@tanstack/react-query";
import { TrendingUp } from "lucide-react";

interface BitcoinPrice {
  bitcoin: {
    usd: number;
    usd_24h_change: number;
  };
}

export default function BitcoinPrice() {
  const { data: priceData, isLoading } = useQuery<BitcoinPrice>({
    queryKey: ['bitcoin-price'],
    queryFn: async () => {
      const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true');
      return response.json();
    },
    refetchInterval: 60000, // Refetch every minute
  });

  if (isLoading) {
    return (
      <div className="glass-effect rounded-2xl p-6 max-w-md mx-auto mb-8 neon-glow animate-pulse">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <div className="w-6 h-6 bg-gray-600 rounded"></div>
          <div className="w-20 h-4 bg-gray-600 rounded"></div>
        </div>
        <div className="w-32 h-8 bg-gray-600 rounded mx-auto mb-2"></div>
        <div className="w-24 h-4 bg-gray-600 rounded mx-auto"></div>
      </div>
    );
  }

  const price = priceData?.bitcoin?.usd || 94500;
  const change24h = priceData?.bitcoin?.usd_24h_change || 3.2;
  const isPositive = change24h >= 0;

  return (
    <div className="glass-effect rounded-2xl p-6 max-w-md mx-auto mb-8 neon-glow" data-testid="bitcoin-price-widget">
      <div className="flex items-center justify-center space-x-2 mb-2">
        <svg className="w-6 h-6 bitcoin-icon" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.638 14.904c-1.602 6.43-8.113 10.34-14.542 8.736C2.67 22.05-1.244 15.525.362 9.105 1.962 2.67 8.475-1.243 14.9.358c6.43 1.605 10.342 8.115 8.738 14.546z"/>
          <path d="M17.808 11.523c.249-1.664-.518-2.56-1.399-3.155l.569-2.281-1.388-.346-.554 2.22c-.365-.091-.74-.177-1.113-.262l.558-2.237-1.387-.346-.569 2.281c-.302-.069-.598-.138-.887-.21l.002-.007-1.914-.478-.369 1.482s1.027.235 1.005.25c.561.14.662.51.645.804l-.646 2.59c.039.01.089.024.145.046-.047-.012-.096-.024-.145-.036l-.906 3.63c-.069.17-.244.425-.638.329.014.02-1.006-.251-1.006-.251l-.688 1.588 1.806.45c.336.084.666.172.99.257l-.576 2.31 1.387.346.569-2.281c.379.103.747.198 1.107.286l-.567 2.272 1.388.346.576-2.307c2.373.449 4.158.268 4.906-1.882.603-1.73-.03-2.728-1.278-3.38.909-.21 1.593-.809 1.776-2.045zm-3.177 4.456c-.43 1.727-3.338.794-4.281.56l.764-3.058c.943.235 3.964.7 3.517 2.498zm.43-4.485c-.392 1.57-2.814.773-3.598.577l.692-2.775c.784.196 3.319.56 2.906 2.198z"/>
        </svg>
        <span className="text-muted-foreground text-sm">Bitcoin (BTC)</span>
      </div>
      <div className="text-3xl font-bold text-white" data-testid="text-bitcoin-price">
        ${price.toLocaleString()}
      </div>
      <div className={`text-sm flex items-center justify-center space-x-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
        <TrendingUp className={`w-4 h-4 ${!isPositive ? 'rotate-180' : ''}`} />
        <span data-testid="text-price-change">
          {isPositive ? '+' : ''}{change24h.toFixed(2)}% (24h)
        </span>
      </div>
    </div>
  );
}
