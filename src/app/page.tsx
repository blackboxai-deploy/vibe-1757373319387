import Link from 'next/link';
import { getFeaturedWines, getBestsellerWines, getWinesOnSale, wineCategories } from '@/data/wines';
import { WineCard } from '@/components/wine/WineCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function HomePage() {
  const featuredWines = getFeaturedWines();
  const bestsellerWines = getBestsellerWines().slice(0, 8);
  const saleWines = getWinesOnSale().slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-wine-gradient-light overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-wine-dark/20 to-transparent" />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-wine-accent text-wine-dark font-medium">
                🏆 Curated by Expert Sommeliers
              </Badge>
              <h1 className="font-playfair text-5xl md:text-6xl font-bold text-wine-dark leading-tight">
                Discover the World's
                <span className="block text-wine-primary">Finest Wines</span>
              </h1>
              <p className="text-xl text-stone-600 max-w-lg leading-relaxed">
                From legendary Bordeaux to emerging New World gems, explore our hand-picked collection 
                of premium wines from renowned vineyards worldwide.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-wine-primary hover:bg-wine-dark text-white font-medium px-8">
                  <Link href="/wines">Explore Collection</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-wine-primary text-wine-primary hover:bg-wine-primary hover:text-white">
                  <Link href="/wines?sale=true">View Sale Wines</Link>
                </Button>
              </div>
              <div className="flex items-center space-x-6 text-sm text-stone-600">
                <div className="flex items-center">
                  <span className="mr-2">🚚</span>
                  <span>Free shipping over $100</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-2">🔒</span>
                  <span>Secure payments</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-2">⭐</span>
                  <span>Expert curation</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/e7d74993-7e63-4d31-8bfd-24cf9ae42407.png"
                  alt="Premium wine collection featuring elegant bottles from world-renowned vineyards"
                  className="w-full rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-wine-primary/20 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Wines Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-wine-light/20 text-wine-dark mb-4">Sommelier's Choice</Badge>
            <h2 className="font-playfair text-4xl font-bold text-wine-dark mb-4">
              Featured Wines
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Hand-selected exceptional wines that represent the pinnacle of winemaking excellence. 
              Each bottle tells a unique story of terroir, tradition, and craftsmanship.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredWines.map((wine) => (
              <WineCard key={wine.id} wine={wine} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline" className="border-wine-primary text-wine-primary hover:bg-wine-primary hover:text-white">
              <Link href="/wines?featured=true">View All Featured Wines</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Wine Categories Section */}
      <section className="py-16 bg-stone-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold text-wine-dark mb-4">
              Shop by Category
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Explore our diverse selection organized by wine style and type. 
              Find the perfect wine for any occasion or palate preference.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wineCategories.map((category) => (
              <Link
                key={category.id}
                href={`/wines?type=${category.type}`}
                className="group relative overflow-hidden rounded-xl bg-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.description}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-playfair text-2xl font-bold">{category.name}</h3>
                    <Badge className="bg-white/20 text-white border-white/30">
                      {category.wineCount} wines
                    </Badge>
                  </div>
                  <p className="text-white/90 text-sm">{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sale Wines Section */}
      {saleWines.length > 0 && (
        <section className="py-16 bg-gradient-to-br from-wine-light/10 to-wine-accent/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Badge className="bg-red-100 text-red-700 mb-4">Limited Time Offers</Badge>
              <h2 className="font-playfair text-4xl font-bold text-wine-dark mb-4">
                Special Sale Wines
              </h2>
              <p className="text-stone-600 max-w-2xl mx-auto">
                Don't miss these exceptional deals on premium wines. 
                Perfect opportunity to explore new favorites or stock up on classics.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {saleWines.map((wine) => (
                <WineCard key={wine.id} wine={wine} showSaleBadge />
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild className="bg-red-600 hover:bg-red-700 text-white">
                <Link href="/wines?sale=true">View All Sale Wines</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Bestsellers Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-amber-100 text-amber-700 mb-4">Customer Favorites</Badge>
            <h2 className="font-playfair text-4xl font-bold text-wine-dark mb-4">
              Bestselling Wines
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Discover the wines our customers love most. These crowd-pleasers 
              represent excellent value and consistent quality across all price ranges.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellerWines.map((wine) => (
              <WineCard key={wine.id} wine={wine} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline" className="border-wine-primary text-wine-primary hover:bg-wine-primary hover:text-white">
              <Link href="/wines?bestsellers=true">View All Bestsellers</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-wine-gradient text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold mb-4">
              Why Wine Lovers Choose Us
            </h2>
            <p className="text-wine-light max-w-2xl mx-auto">
              More than just a wine store - we're your trusted partner in wine discovery and education.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏆</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">Expert Curation</h3>
              <p className="text-wine-light text-sm">
                Every wine selected by certified sommeliers for quality and authenticity.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌍</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">Global Selection</h3>
              <p className="text-wine-light text-sm">
                Wines from prestigious vineyards across France, Italy, California, and beyond.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚚</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">Fast & Safe Delivery</h3>
              <p className="text-wine-light text-sm">
                Climate-controlled shipping ensures your wines arrive in perfect condition.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💎</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">Best Value</h3>
              <p className="text-wine-light text-sm">
                Competitive pricing with regular sales and exclusive member benefits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-stone-100">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-playfair text-3xl font-bold text-wine-dark mb-4">
              Join the Wine Community
            </h2>
            <p className="text-stone-600 mb-8">
              Get expert wine recommendations, exclusive offers, and vineyard stories 
              delivered to your inbox every week.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wine-primary focus:border-transparent"
              />
              <Button className="bg-wine-primary hover:bg-wine-dark text-white font-medium px-8">
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-stone-500 mt-4">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}