import { Wine, WineCategory } from '@/types';

export const wineCategories: WineCategory[] = [
  {
    id: 'red-wines',
    name: 'Red Wines',
    type: 'red',
    description: 'Rich, bold, and complex red wines from around the world',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f55aeae2-4a12-4d10-8870-1b12c12df454.png',
    wineCount: 45
  },
  {
    id: 'white-wines',
    name: 'White Wines',
    type: 'white',
    description: 'Crisp, elegant white wines perfect for any occasion',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/08fdc7b8-8b2a-4e2a-ab0f-524b9e0c509e.png',
    wineCount: 38
  },
  {
    id: 'sparkling-wines',
    name: 'Sparkling Wines',
    type: 'sparkling',
    description: 'Celebratory champagnes and sparkling wines',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/49873bfa-5083-459f-ab86-389a2f5ec5f5.png',
    wineCount: 22
  },
  {
    id: 'rose-wines',
    name: 'Rosé Wines',
    type: 'rosé',
    description: 'Light, refreshing rosé wines for summer enjoyment',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b4a30aeb-1e1b-4a82-bf97-bb6b82cbfd61.png',
    wineCount: 18
  },
  {
    id: 'dessert-wines',
    name: 'Dessert Wines',
    type: 'dessert',
    description: 'Sweet, rich dessert wines and late harvest varieties',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/1a59b619-3e01-4646-8767-085cffd0f390.png',
    wineCount: 12
  },
  {
    id: 'fortified-wines',
    name: 'Fortified Wines',
    type: 'fortified',
    description: 'Port, Sherry, and other fortified wine specialties',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/5527f3ac-3c9c-43f3-8059-e528eb2f63b5.png',
    wineCount: 8
  }
];

export const wines: Wine[] = [
  // Featured Red Wines
  {
    id: 'opus-one-2019',
    name: 'Opus One',
    producer: 'Opus One Winery',
    vintage: 2019,
    region: 'Napa Valley',
    country: 'United States',
    type: 'red',
    grapeVariety: ['Cabernet Sauvignon', 'Merlot', 'Petit Verdot', 'Cabernet Franc'],
    alcoholContent: 14.5,
    price: 459.99,
    originalPrice: 499.99,
    description: 'A legendary Bordeaux-style blend from one of Napa Valley\'s most prestigious wineries. This vintage showcases exceptional balance and complexity.',
    tastingNotes: ['Dark cherry', 'Cassis', 'Cedar', 'Tobacco', 'Dark chocolate'],
    pairingsSuggestions: ['Grilled ribeye steak', 'Lamb with herbs', 'Aged cheeses', 'Dark chocolate desserts'],
    servingTemperature: '16-18°C',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/47fcf50c-283d-4305-8d90-d978c81a734a.png',
    rating: 4.8,
    reviewCount: 156,
    inStock: true,
    stockQuantity: 24,
    isFeature: true,
    isBestseller: true,
    isOnSale: true,
    bottleSize: '750ml',
    awards: ['Wine Spectator 96 points', 'Robert Parker 95+ points'],
    winemaker: 'Michael Silacci'
  },
  {
    id: 'dom-perignon-2013',
    name: 'Dom Pérignon Vintage',
    producer: 'Moët & Chandon',
    vintage: 2013,
    region: 'Champagne',
    country: 'France',
    type: 'sparkling',
    grapeVariety: ['Chardonnay', 'Pinot Noir'],
    alcoholContent: 12.5,
    price: 299.99,
    description: 'The pinnacle of champagne excellence, Dom Pérignon 2013 offers extraordinary finesse and complexity with a remarkable aging potential.',
    tastingNotes: ['White flowers', 'Citrus zest', 'Brioche', 'Minerals', 'Honey'],
    pairingsSuggestions: ['Oysters', 'Caviar', 'Lobster', 'Foie gras', 'Wedding cake'],
    servingTemperature: '6-8°C',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/7fd9039b-1ecd-4276-9f4b-142b2fb5574b.png',
    rating: 4.9,
    reviewCount: 203,
    inStock: true,
    stockQuantity: 18,
    isFeature: true,
    isBestseller: true,
    isOnSale: false,
    bottleSize: '750ml',
    awards: ['Champagne of the Year 2023', 'Decanter 98 points'],
    winemaker: 'Richard Geoffroy'
  },
  {
    id: 'caymus-cabernet-2021',
    name: 'Caymus Cabernet Sauvignon',
    producer: 'Caymus Vineyards',
    vintage: 2021,
    region: 'Napa Valley',
    country: 'United States',
    type: 'red',
    grapeVariety: ['Cabernet Sauvignon'],
    alcoholContent: 14.9,
    price: 89.99,
    description: 'Rich, full-bodied Cabernet Sauvignon with signature Napa Valley character. Known for its approachable style and consistent quality.',
    tastingNotes: ['Blackberry', 'Vanilla', 'Mocha', 'Spice', 'Smooth tannins'],
    pairingsSuggestions: ['BBQ ribs', 'Grilled portobello', 'Beef brisket', 'Mature cheeses'],
    servingTemperature: '16-18°C',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/42a115db-d3ac-405b-a04e-e5556dbf360f.png',
    rating: 4.6,
    reviewCount: 89,
    inStock: true,
    stockQuantity: 45,
    isFeature: false,
    isBestseller: true,
    isOnSale: false,
    bottleSize: '750ml'
  },
  {
    id: 'cloudy-bay-sauvignon-2022',
    name: 'Cloudy Bay Sauvignon Blanc',
    producer: 'Cloudy Bay',
    vintage: 2022,
    region: 'Marlborough',
    country: 'New Zealand',
    type: 'white',
    grapeVariety: ['Sauvignon Blanc'],
    alcoholContent: 13.0,
    price: 32.99,
    originalPrice: 39.99,
    description: 'The wine that put New Zealand Sauvignon Blanc on the world map. Intensely aromatic with vibrant acidity.',
    tastingNotes: ['Passion fruit', 'Gooseberry', 'Fresh herbs', 'Citrus', 'Mineral finish'],
    pairingsSuggestions: ['Seafood', 'Goat cheese salad', 'Asian cuisine', 'Fresh oysters'],
    servingTemperature: '8-10°C',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6e1bdd46-6b4d-487d-b3a0-d3caebc06ee5.png',
    rating: 4.4,
    reviewCount: 142,
    inStock: true,
    stockQuantity: 67,
    isFeature: false,
    isBestseller: true,
    isOnSale: true,
    bottleSize: '750ml'
  },
  {
    id: 'whispering-angel-rose-2022',
    name: 'Whispering Angel Rosé',
    producer: 'Château d\'Esclans',
    vintage: 2022,
    region: 'Provence',
    country: 'France',
    type: 'rosé',
    grapeVariety: ['Grenache', 'Cinsault', 'Rolle'],
    alcoholContent: 13.0,
    price: 24.99,
    description: 'The benchmark Provence rosé that started the pink wine revolution. Crisp, dry, and endlessly drinkable.',
    tastingNotes: ['Red berries', 'White peach', 'Citrus', 'Minerality', 'Clean finish'],
    pairingsSuggestions: ['Mediterranean dishes', 'Grilled fish', 'Summer salads', 'Soft cheeses'],
    servingTemperature: '8-10°C',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c4d5ef97-c220-4daa-9ffa-256a7007a99a.png',
    rating: 4.3,
    reviewCount: 178,
    inStock: true,
    stockQuantity: 89,
    isFeature: true,
    isBestseller: true,
    isOnSale: false,
    bottleSize: '750ml'
  },
  {
    id: 'barolo-brunate-2018',
    name: 'Barolo Brunate',
    producer: 'Vietti',
    vintage: 2018,
    region: 'Piedmont',
    country: 'Italy',
    type: 'red',
    grapeVariety: ['Nebbiolo'],
    alcoholContent: 14.0,
    price: 125.00,
    description: 'A prestigious Barolo from the renowned Brunate vineyard. This wine exemplifies the elegance and power of Nebbiolo.',
    tastingNotes: ['Rose petals', 'Tar', 'Red cherry', 'Leather', 'Truffle'],
    pairingsSuggestions: ['Truffle risotto', 'Braised beef', 'Aged Parmigiano', 'Wild mushrooms'],
    servingTemperature: '18-20°C',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/dee01cef-cf91-42fa-b1e8-39434146cd06.png',
    rating: 4.7,
    reviewCount: 94,
    inStock: true,
    stockQuantity: 32,
    isFeature: false,
    isBestseller: false,
    isOnSale: false,
    bottleSize: '750ml',
    awards: ['Gambero Rosso 3 Glasses']
  },
  {
    id: 'chablis-premier-cru-2021',
    name: 'Chablis Premier Cru Montmains',
    producer: 'Louis Michel & Fils',
    vintage: 2021,
    region: 'Burgundy',
    country: 'France',
    type: 'white',
    grapeVariety: ['Chardonnay'],
    alcoholContent: 13.5,
    price: 78.99,
    description: 'Classic Chablis from a premier cru vineyard. Pure, mineral-driven Chardonnay with exceptional terroir expression.',
    tastingNotes: ['Green apple', 'Oyster shell', 'Lemon zest', 'Mineral', 'Crisp acidity'],
    pairingsSuggestions: ['Fresh oysters', 'Sushi', 'Roasted chicken', 'Gruyère cheese'],
    servingTemperature: '10-12°C',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/37f9abf4-6d5a-419d-827c-5fd880a77c8d.png',
    rating: 4.5,
    reviewCount: 67,
    inStock: true,
    stockQuantity: 28,
    isFeature: false,
    isBestseller: false,
    isOnSale: false,
    bottleSize: '750ml'
  },
  {
    id: 'veuve-clicquot-brut',
    name: 'Veuve Clicquot Brut',
    producer: 'Veuve Clicquot',
    vintage: 0, // NV
    region: 'Champagne',
    country: 'France',
    type: 'sparkling',
    grapeVariety: ['Pinot Noir', 'Chardonnay', 'Pinot Meunier'],
    alcoholContent: 12.0,
    price: 89.99,
    originalPrice: 99.99,
    description: 'The iconic yellow label champagne that has been a symbol of celebration for over 200 years.',
    tastingNotes: ['Apple', 'Pear', 'Brioche', 'Vanilla', 'Persistent bubbles'],
    pairingsSuggestions: ['Smoked salmon', 'Fried chicken', 'Fruit tarts', 'Celebrations'],
    servingTemperature: '6-8°C',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/1cad1c71-a726-414b-bc83-89bbfafa3664.png',
    rating: 4.4,
    reviewCount: 234,
    inStock: true,
    stockQuantity: 56,
    isFeature: true,
    isBestseller: true,
    isOnSale: true,
    bottleSize: '750ml'
  },
  {
    id: 'silver-oak-alexander-2019',
    name: 'Silver Oak Alexander Valley Cabernet',
    producer: 'Silver Oak Cellars',
    vintage: 2019,
    region: 'Alexander Valley',
    country: 'United States',
    type: 'red',
    grapeVariety: ['Cabernet Sauvignon'],
    alcoholContent: 14.4,
    price: 115.00,
    description: 'Legendary American Cabernet aged exclusively in American oak. Rich, bold, and distinctively American.',
    tastingNotes: ['Blackberry', 'Vanilla', 'Coconut', 'Spice', 'American oak'],
    pairingsSuggestions: ['Prime rib', 'BBQ brisket', 'Blue cheese', 'Dark chocolate'],
    servingTemperature: '16-18°C',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a5abd391-2bce-42c3-883d-6c6e0fd8cfa7.png',
    rating: 4.6,
    reviewCount: 128,
    inStock: true,
    stockQuantity: 41,
    isFeature: false,
    isBestseller: true,
    isOnSale: false,
    bottleSize: '750ml'
  },
  {
    id: 'sancerre-henri-bourgeois-2022',
    name: 'Sancerre',
    producer: 'Henri Bourgeois',
    vintage: 2022,
    region: 'Loire Valley',
    country: 'France',
    type: 'white',
    grapeVariety: ['Sauvignon Blanc'],
    alcoholContent: 13.0,
    price: 42.99,
    description: 'Classic Loire Valley Sauvignon Blanc with mineral complexity and elegant fruit expression.',
    tastingNotes: ['Grapefruit', 'Gooseberry', 'Flint', 'Fresh herbs', 'Mineral finish'],
    pairingsSuggestions: ['Goat cheese', 'Seafood', 'Asparagus', 'Fresh herbs'],
    servingTemperature: '8-10°C',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/4c03bf8c-7f13-4d5b-99e5-e2e0e743817c.png',
    rating: 4.3,
    reviewCount: 87,
    inStock: true,
    stockQuantity: 73,
    isFeature: false,
    isBestseller: false,
    isOnSale: false,
    bottleSize: '750ml'
  },
  {
    id: 'taylor-fladgate-port-20yr',
    name: '20 Year Old Tawny Port',
    producer: 'Taylor Fladgate',
    vintage: 0, // NV aged wine
    region: 'Douro',
    country: 'Portugal',
    type: 'fortified',
    grapeVariety: ['Touriga Nacional', 'Touriga Franca', 'Tinta Roriz'],
    alcoholContent: 20.0,
    price: 89.99,
    description: 'Exceptional aged tawny port with 20 years of careful maturation in oak. Rich, complex, and sophisticated.',
    tastingNotes: ['Dried fruits', 'Nuts', 'Caramel', 'Orange peel', 'Spices'],
    pairingsSuggestions: ['Blue cheese', 'Chocolate desserts', 'Nuts', 'After dinner'],
    servingTemperature: '16-18°C',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/ab4e20a0-848f-4c1c-bcd8-64db35a3640f.png',
    rating: 4.7,
    reviewCount: 156,
    inStock: true,
    stockQuantity: 23,
    isFeature: false,
    isBestseller: false,
    isOnSale: false,
    bottleSize: '750ml',
    awards: ['Best Aged Tawny 2023']
  },
  {
    id: 'riesling-eiswein-2020',
    name: 'Riesling Eiswein',
    producer: 'Dr. Loosen',
    vintage: 2020,
    region: 'Mosel',
    country: 'Germany',
    type: 'dessert',
    grapeVariety: ['Riesling'],
    alcoholContent: 8.0,
    price: 149.99,
    description: 'Rare ice wine made from grapes frozen on the vine. Intensely sweet with brilliant acidity.',
    tastingNotes: ['Honey', 'Apricot', 'Peach', 'Citrus', 'Mineral backbone'],
    pairingsSuggestions: ['Fruit tarts', 'Foie gras', 'Blue cheese', 'Crème brûlée'],
    servingTemperature: '6-8°C',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a4935c4f-e33e-4e29-9b93-869c74f6e064.png',
    rating: 4.8,
    reviewCount: 45,
    inStock: true,
    stockQuantity: 12,
    isFeature: false,
    isBestseller: false,
    isOnSale: false,
    bottleSize: '375ml'
  },
  // Additional wines to reach a good selection
  {
    id: 'kendall-jackson-chardonnay-2021',
    name: 'Vintner\'s Reserve Chardonnay',
    producer: 'Kendall-Jackson',
    vintage: 2021,
    region: 'California',
    country: 'United States',
    type: 'white',
    grapeVariety: ['Chardonnay'],
    alcoholContent: 13.5,
    price: 22.99,
    originalPrice: 27.99,
    description: 'America\'s favorite Chardonnay with perfect balance of fruit and oak.',
    tastingNotes: ['Vanilla', 'Tropical fruit', 'Butter', 'Oak', 'Crisp finish'],
    pairingsSuggestions: ['Roasted chicken', 'Lobster', 'Creamy pasta', 'Soft cheeses'],
    servingTemperature: '10-12°C',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/91f6189d-9175-486c-8823-288f7c384651.png',
    rating: 4.2,
    reviewCount: 189,
    inStock: true,
    stockQuantity: 95,
    isFeature: false,
    isBestseller: true,
    isOnSale: true,
    bottleSize: '750ml'
  },
  {
    id: 'malbec-catena-2020',
    name: 'Malbec',
    producer: 'Catena Zapata',
    vintage: 2020,
    region: 'Mendoza',
    country: 'Argentina',
    type: 'red',
    grapeVariety: ['Malbec'],
    alcoholContent: 14.2,
    price: 28.99,
    description: 'High-altitude Malbec with intense color and exceptional fruit concentration.',
    tastingNotes: ['Plum', 'Blackberry', 'Violet', 'Spice', 'Smooth tannins'],
    pairingsSuggestions: ['Grilled steak', 'Empanadas', 'Hard cheeses', 'BBQ'],
    servingTemperature: '16-18°C',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/86f7c223-98d8-497d-8d05-dd98013627a3.png',
    rating: 4.4,
    reviewCount: 134,
    inStock: true,
    stockQuantity: 78,
    isFeature: false,
    isBestseller: true,
    isOnSale: false,
    bottleSize: '750ml'
  },
  {
    id: 'prosecco-la-marca',
    name: 'Prosecco',
    producer: 'La Marca',
    vintage: 0, // NV
    region: 'Veneto',
    country: 'Italy',
    type: 'sparkling',
    grapeVariety: ['Glera'],
    alcoholContent: 11.0,
    price: 14.99,
    originalPrice: 18.99,
    description: 'Light, fresh, and fruity Italian Prosecco perfect for celebrations or casual sipping.',
    tastingNotes: ['Green apple', 'Pear', 'Citrus', 'Floral', 'Fine bubbles'],
    pairingsSuggestions: ['Aperitif', 'Light appetizers', 'Brunch', 'Fruit desserts'],
    servingTemperature: '6-8°C',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/771f86dd-eb16-4f37-83d0-7de4f616b5e4.png',
    rating: 4.1,
    reviewCount: 267,
    inStock: true,
    stockQuantity: 145,
    isFeature: false,
    isBestseller: true,
    isOnSale: true,
    bottleSize: '750ml'
  }
];

// Helper functions for data manipulation
export const getFeaturedWines = (): Wine[] => {
  return wines.filter(wine => wine.isFeature);
};

export const getBestsellerWines = (): Wine[] => {
  return wines.filter(wine => wine.isBestseller);
};

export const getWinesByType = (type: Wine['type']): Wine[] => {
  return wines.filter(wine => wine.type === type);
};

export const getWinesOnSale = (): Wine[] => {
  return wines.filter(wine => wine.isOnSale);
};

export const getWineById = (id: string): Wine | undefined => {
  return wines.find(wine => wine.id === id);
};

export const searchWines = (query: string): Wine[] => {
  const lowercaseQuery = query.toLowerCase();
  return wines.filter(wine => 
    wine.name.toLowerCase().includes(lowercaseQuery) ||
    wine.producer.toLowerCase().includes(lowercaseQuery) ||
    wine.region.toLowerCase().includes(lowercaseQuery) ||
    wine.grapeVariety.some(grape => grape.toLowerCase().includes(lowercaseQuery))
  );
};

export const getWinesByPriceRange = (min: number, max: number): Wine[] => {
  return wines.filter(wine => wine.price >= min && wine.price <= max);
};

export const sortWines = (wines: Wine[], sortBy: string): Wine[] => {
  const sorted = [...wines];
  
  switch (sortBy) {
    case 'price-low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'vintage':
      return sorted.sort((a, b) => b.vintage - a.vintage);
    default:
      return sorted;
  }
};