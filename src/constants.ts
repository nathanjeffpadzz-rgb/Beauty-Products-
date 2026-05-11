export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  bestFor: string;
  rating: number;
  reviews: number;
  ingredients: string[];
  description: string;
  badge?: 'Bestseller' | 'New' | 'Limited';
  color: string;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Vitamin C Brightening Serum',
    price: 48,
    category: 'Serums',
    bestFor: 'Dull, Uneven Skin',
    rating: 4.9,
    reviews: 1240,
    ingredients: ['15% Vitamin C', 'Niacinamide', 'Ferulic Acid'],
    description: 'A powerful antioxidant serum that visibly brightens and firms while protecting against environmental stressors.',
    badge: 'Bestseller',
    color: 'bg-[#FFEBCC]'
  },
  {
    id: '2',
    name: 'Peptide Repair Night Serum',
    price: 64,
    category: 'Serums',
    bestFor: 'Aging, Fine Lines',
    rating: 4.8,
    reviews: 892,
    ingredients: ['Matrixyl 3000', 'Retinal', 'Hyaluronic Acid'],
    description: 'An advanced overnight treatment that boosts collagen production and targets signs of aging.',
    badge: 'New',
    color: 'bg-[#E6E6FA]'
  },
  {
    id: '3',
    name: 'Barrier Restore Moisturizer',
    price: 42,
    category: 'Moisturizers',
    bestFor: 'Dry, Sensitive Skin',
    rating: 4.9,
    reviews: 2100,
    ingredients: ['Ceramides', 'Squalane', 'Beta-Glucan'],
    description: 'A rich, soothing cream that reinforces your skin\'s natural moisture barrier.',
    badge: 'Bestseller',
    color: 'bg-[#F0FFF0]'
  },
  {
    id: '4',
    name: 'Gentle Milky Cleanser',
    price: 32,
    category: 'Cleansers',
    bestFor: 'All Skin Types',
    rating: 4.7,
    reviews: 3400,
    ingredients: ['Oat Extract', 'Glycerin', 'Panthenol'],
    description: 'A non-stripping cleanser that removes impurities while maintaining hydration.',
    color: 'bg-[#F2F2F2]'
  },
  {
    id: '5',
    name: 'Daily Defense SPF 50+',
    price: 38,
    category: 'SPF',
    bestFor: 'Daily Protection',
    rating: 4.8,
    reviews: 1890,
    ingredients: ['Zinc Oxide', 'Niacinamide', 'Vitamin E'],
    description: 'Weightless broad-spectrum protection with a sheer, invisible finish.',
    badge: 'Limited',
    color: 'bg-[#FFF5EE]'
  },
  {
    id: '6',
    name: 'AHA/BHA Exfoliating Toner',
    price: 44,
    category: 'Cleansers',
    bestFor: 'Oily, Acne-Prone',
    rating: 4.6,
    reviews: 756,
    ingredients: ['Glycolic Acid', 'Salicylic Acid', 'Centella Asiatica'],
    description: 'Resurfacing toner that clears pores and improves texture without irritation.',
    color: 'bg-[#E0F2F1]'
  }
];

export const REVIEWS = [
  {
    id: '1',
    rating: 5,
    headline: 'My hyperpigmentation is GONE',
    body: 'I have tried everything for my dark spots, and this Vitamin C serum is the only thing that worked. My skin has never been this clear.',
    author: 'Mia R.',
    verified: true,
    product: 'Vitamin C Brightening Serum',
    helpful: 24
  },
  {
    id: '2',
    rating: 5,
    headline: 'Absolute holy grail',
    body: 'The Peptide Night Serum has completely changed my skin texture. It feels so much firmer and I actually look forward to my night routine.',
    author: 'Sarah J.',
    verified: true,
    product: 'Peptide Repair Night Serum',
    helpful: 12
  },
  {
    id: '3',
    rating: 5,
    headline: 'Saved my sensitive skin',
    body: 'Every moisturizer used to sting my face until I found Lumina. The Barrier Restore is so gentle and effective.',
    author: 'David K.',
    verified: true,
    product: 'Barrier Restore Moisturizer',
    helpful: 31
  }
];
