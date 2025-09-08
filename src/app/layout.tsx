import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/contexts/CartContext';
import { UserProvider } from '@/contexts/UserContext';
import { MainNavigation } from '@/components/navigation/MainNavigation';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter'
});

const playfairDisplay = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair'
});

export const metadata: Metadata = {
  title: 'Wine Supermarket - Premium Wines from Around the World',
  description: 'Discover exceptional wines from renowned vineyards worldwide. Shop premium red wines, elegant whites, sparkling champagnes, and rare vintages with expert curation and fast delivery.',
  keywords: 'wine, premium wine, red wine, white wine, champagne, sparkling wine, wine delivery, wine shop, vineyard, sommelier',
  openGraph: {
    title: 'Wine Supermarket - Premium Wines from Around the World',
    description: 'Discover exceptional wines from renowned vineyards worldwide.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wine Supermarket - Premium Wines from Around the World',
    description: 'Discover exceptional wines from renowned vineyards worldwide.',
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfairDisplay.variable} font-sans antialiased min-h-screen bg-gradient-to-br from-stone-50 to-stone-100`}>
        <UserProvider>
          <CartProvider>
            <div className="flex min-h-screen flex-col">
              <MainNavigation />
              <main className="flex-1">
                {children}
              </main>
              <footer className="border-t bg-white/80 backdrop-blur-sm">
                <div className="container mx-auto px-4 py-12">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div>
                      <h3 className="font-playfair text-2xl font-bold text-wine-dark mb-4">Wine Supermarket</h3>
                      <p className="text-stone-600 mb-4">
                        Curating exceptional wines from the world's finest vineyards since 2020. 
                        Your journey to wine excellence begins here.
                      </p>
                      <p className="text-stone-500 text-sm">
                        © 2024 Wine Supermarket. All rights reserved.
                      </p>
                    </div>
                    
                    {/* Shop Links */}
                    <div>
                      <h4 className="font-semibold text-wine-dark mb-4">Shop Wines</h4>
                      <ul className="space-y-2">
                        <li><a href="/wines?type=red" className="text-stone-600 hover:text-wine-dark transition-colors">Red Wines</a></li>
                        <li><a href="/wines?type=white" className="text-stone-600 hover:text-wine-dark transition-colors">White Wines</a></li>
                        <li><a href="/wines?type=sparkling" className="text-stone-600 hover:text-wine-dark transition-colors">Sparkling Wines</a></li>
                        <li><a href="/wines?type=rosé" className="text-stone-600 hover:text-wine-dark transition-colors">Rosé Wines</a></li>
                        <li><a href="/wines?sale=true" className="text-stone-600 hover:text-wine-dark transition-colors">Sale Wines</a></li>
                      </ul>
                    </div>
                    
                    {/* Customer Service */}
                    <div>
                      <h4 className="font-semibold text-wine-dark mb-4">Customer Service</h4>
                      <ul className="space-y-2">
                        <li><a href="/contact" className="text-stone-600 hover:text-wine-dark transition-colors">Contact Us</a></li>
                        <li><a href="/shipping" className="text-stone-600 hover:text-wine-dark transition-colors">Shipping Info</a></li>
                        <li><a href="/returns" className="text-stone-600 hover:text-wine-dark transition-colors">Returns</a></li>
                        <li><a href="/faq" className="text-stone-600 hover:text-wine-dark transition-colors">FAQ</a></li>
                        <li><a href="/wine-guide" className="text-stone-600 hover:text-wine-dark transition-colors">Wine Guide</a></li>
                      </ul>
                    </div>
                    
                    {/* Newsletter */}
                    <div>
                      <h4 className="font-semibold text-wine-dark mb-4">Stay Connected</h4>
                      <p className="text-stone-600 mb-4">
                        Get wine recommendations, special offers, and vineyard stories delivered to your inbox.
                      </p>
                      <div className="flex">
                        <input 
                          type="email" 
                          placeholder="Enter your email"
                          className="flex-1 px-3 py-2 border border-stone-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-wine-primary focus:border-transparent text-sm"
                        />
                        <button className="bg-wine-primary hover:bg-wine-dark text-white px-4 py-2 rounded-r-md transition-colors text-sm font-medium">
                          Subscribe
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border-t border-stone-200 mt-8 pt-8 text-center">
                    <p className="text-stone-500 text-sm">
                      Please drink responsibly. Must be 21+ to purchase alcohol.
                    </p>
                  </div>
                </div>
              </footer>
            </div>
            <Toaster richColors position="top-right" />
          </CartProvider>
        </UserProvider>
      </body>
    </html>
  );
}