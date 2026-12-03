/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ShoppingBag, 
  User, 
  Gamepad2, 
  ShieldCheck, 
  Zap, 
  Filter,
  ChevronRight,
  Star,
  CheckCircle2,
  Menu,
  X,
  Flame,
  TrendingUp,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface GameListing {
  id: string;
  title: string;
  game: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  features: string[];
  isHot?: boolean;
  category: 'RPG' | 'MOBA' | 'FPS' | 'MMORPG';
}

// --- Mock Data ---

const MOCK_LISTINGS: GameListing[] = [
  {
    id: '1',
    title: 'Genshin Impact AR 58 - C6 Raiden + Signature',
    game: 'Genshin Impact',
    price: 12500,
    image: 'https://picsum.photos/seed/genshin/800/600',
    rating: 4.9,
    reviews: 124,
    features: ['Full Access', 'Email Changeable', 'Safe Guarantee'],
    isHot: true,
    category: 'RPG'
  },
  {
    id: '2',
    title: 'ROV Glorious Ruler - All Heroes + 200 Skins',
    game: 'ROV',
    price: 4500,
    image: 'https://picsum.photos/seed/rov/800/600',
    rating: 4.8,
    reviews: 89,
    features: ['Rank Conqueror', 'Rare Skins', 'Instant Delivery'],
    isHot: true,
    category: 'MOBA'
  },
  {
    id: '3',
    title: 'Valorant Radiant Account - Reaver & Prime Sets',
    game: 'Valorant',
    price: 8900,
    image: 'https://picsum.photos/seed/valorant/800/600',
    rating: 5.0,
    reviews: 45,
    features: ['Radiant Rank', 'Full Skin Set', 'Verified Seller'],
    category: 'FPS'
  },
  {
    id: '4',
    title: 'Free Fire Grandmaster - Old Season Items',
    game: 'Free Fire',
    price: 3200,
    image: 'https://picsum.photos/seed/freefire/800/600',
    rating: 4.7,
    reviews: 210,
    features: ['Rare Bundles', 'Season 1 Items', 'Fast Support'],
    category: 'FPS'
  },
  {
    id: '5',
    title: 'PUBG Mobile Conqueror - M416 Glacier Max',
    game: 'PUBG Mobile',
    price: 15000,
    image: 'https://picsum.photos/seed/pubg/800/600',
    rating: 4.9,
    reviews: 67,
    features: ['Glacier Max', 'Conqueror Frame', 'Safe Link'],
    isHot: true,
    category: 'FPS'
  },
  {
    id: '6',
    title: 'Honkai: Star Rail - E6 Acheron + LC',
    game: 'Honkai: Star Rail',
    price: 18000,
    image: 'https://picsum.photos/seed/hsr/800/600',
    rating: 4.9,
    reviews: 32,
    features: ['Endgame Ready', 'Top Tier Build', 'Clean Bind'],
    category: 'RPG'
  }
];

const CATEGORIES = ['All', 'Genshin Impact', 'ROV', 'Valorant', 'PUBG Mobile', 'Honkai: Star Rail'];

// --- Components ---

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500 p-2 rounded-xl">
              <Gamepad2 className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-zinc-900">GameID <span className="text-emerald-500">Market</span></span>
          </div>

          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search for games, accounts, or skins..." 
                className="w-full pl-10 pr-4 py-2 bg-zinc-100 border-none rounded-full text-sm focus:ring-2 focus:ring-emerald-500 transition-all"
              />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button className="text-zinc-600 hover:text-emerald-500 font-medium transition-colors">Sell ID</button>
            <button className="relative text-zinc-600 hover:text-emerald-500 transition-colors">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </button>
            <button className="flex items-center gap-2 bg-zinc-900 text-white px-5 py-2 rounded-full hover:bg-zinc-800 transition-all shadow-md">
              <User className="w-4 h-4" />
              <span className="text-sm font-medium">Login</span>
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-zinc-600">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-zinc-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="w-full pl-10 pr-4 py-2 bg-zinc-100 border-none rounded-full text-sm"
                />
              </div>
              <button className="block w-full text-left py-2 text-zinc-600 font-medium">Sell ID</button>
              <button className="block w-full text-left py-2 text-zinc-600 font-medium">My Orders</button>
              <button className="w-full bg-emerald-500 text-white py-3 rounded-xl font-bold">Login / Register</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <div className="relative overflow-hidden bg-zinc-900 py-16 sm:py-24">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#10b981_0,transparent_50%)]" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-6 border border-emerald-500/20">
              <ShieldCheck className="w-3 h-3" />
              100% Secure Marketplace
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
              Level Up Your Gaming <br />
              <span className="text-emerald-500">Instantly & Safely</span>
            </h1>
            <p className="text-zinc-400 text-lg mb-10 max-w-2xl mx-auto">
              The most trusted platform to buy and sell premium game accounts. 
              Verified sellers, instant delivery, and 24/7 support.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 bg-emerald-500 text-white rounded-2xl font-bold text-lg hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2">
                Browse Accounts <ChevronRight className="w-5 h-5" />
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white rounded-2xl font-bold text-lg hover:bg-white/20 transition-all backdrop-blur-sm border border-white/10">
                Sell Your ID
              </button>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
          {[
            { icon: <Zap className="text-yellow-400" />, label: "Instant Delivery", sub: "Under 5 minutes" },
            { icon: <ShieldCheck className="text-emerald-400" />, label: "Safe Guarantee", sub: "100% Money back" },
            { icon: <Star className="text-orange-400" />, label: "Verified Sellers", sub: "Top rated only" },
            { icon: <TrendingUp className="text-blue-400" />, label: "Best Prices", sub: "Market competitive" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-sm"
            >
              <div className="mb-2">{item.icon}</div>
              <div className="text-white font-bold text-sm">{item.label}</div>
              <div className="text-zinc-500 text-xs">{item.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ListingCard = ({ listing }: { listing: GameListing }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      className="group bg-white rounded-3xl border border-zinc-100 overflow-hidden hover:shadow-2xl hover:shadow-zinc-200/50 transition-all duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={listing.image} 
          alt={listing.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {listing.isHot && (
            <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-lg">
              <Flame className="w-3 h-3" /> HOT
            </span>
          )}
          <span className="bg-white/90 backdrop-blur-sm text-zinc-900 text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
            {listing.game}
          </span>
        </div>
        <div className="absolute bottom-3 right-3">
          <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
            <Star className="w-3 h-3 text-orange-400 fill-orange-400" />
            <span className="text-[10px] font-bold text-zinc-900">{listing.rating}</span>
          </div>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-bold text-zinc-900 line-clamp-2 mb-3 group-hover:text-emerald-600 transition-colors">
          {listing.title}
        </h3>
        
        <div className="space-y-2 mb-4">
          {listing.features.map((feature, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-zinc-500">
              <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              {feature}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-zinc-50">
          <div>
            <div className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Price</div>
            <div className="text-xl font-black text-zinc-900">
              ฿{listing.price.toLocaleString()}
            </div>
          </div>
          <button className="bg-zinc-100 text-zinc-900 p-3 rounded-2xl group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredListings = useMemo(() => {
    return MOCK_LISTINGS.filter(item => {
      const matchesCategory = activeCategory === 'All' || item.game === activeCategory;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           item.game.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
      <Navbar />
      
      <main>
        <Hero />

        {/* Categories & Filter Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
          <div className="bg-white p-4 rounded-3xl shadow-xl shadow-zinc-200/50 border border-zinc-100">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap px-6 py-2.5 rounded-2xl text-sm font-bold transition-all ${
                      activeCategory === cat 
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                        : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              
              <div className="flex items-center gap-3">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
                  <input 
                    type="text" 
                    placeholder="Filter results..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <button className="p-2.5 bg-zinc-100 text-zinc-600 rounded-2xl hover:bg-zinc-200 transition-all">
                  <Filter className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Listings Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl font-black text-zinc-900 flex items-center gap-2">
                <TrendingUp className="text-emerald-500 w-6 h-6" />
                Trending Listings
              </h2>
              <p className="text-zinc-500 text-sm">Hand-picked premium accounts for you</p>
            </div>
            <button className="text-emerald-600 font-bold text-sm flex items-center gap-1 hover:underline">
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </AnimatePresence>
          </div>

          {filteredListings.length === 0 && (
            <div className="text-center py-20">
              <div className="bg-zinc-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="text-zinc-400 w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900">No results found</h3>
              <p className="text-zinc-500">Try adjusting your filters or search query</p>
            </div>
          )}
        </section>

        {/* Features / Trust Section */}
        <section className="bg-white py-20 border-y border-zinc-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="bg-emerald-50 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <ShieldCheck className="text-emerald-600 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">Buyer Protection</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  Your money is held in escrow until you confirm the account works perfectly. 100% money-back guarantee.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-50 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <Zap className="text-blue-600 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">Instant Delivery</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  Most accounts are delivered automatically within seconds of payment. No waiting for sellers.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-orange-50 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <Clock className="text-orange-600 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">24/7 Support</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  Our dedicated support team is always here to help you with any issues or questions.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-emerald-500 p-2 rounded-xl">
                  <Gamepad2 className="text-white w-6 h-6" />
                </div>
                <span className="text-xl font-bold tracking-tight">GameID Market</span>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                The world's leading marketplace for premium game accounts and digital assets. Secure, fast, and reliable.
              </p>
              <div className="flex gap-4">
                {/* Social icons placeholders */}
                <div className="w-8 h-8 bg-white/10 rounded-lg hover:bg-emerald-500 transition-colors cursor-pointer" />
                <div className="w-8 h-8 bg-white/10 rounded-lg hover:bg-emerald-500 transition-colors cursor-pointer" />
                <div className="w-8 h-8 bg-white/10 rounded-lg hover:bg-emerald-500 transition-colors cursor-pointer" />
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Marketplace</h4>
              <ul className="space-y-4 text-zinc-400 text-sm">
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">Genshin Impact</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">ROV (Arena of Valor)</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">Valorant</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">PUBG Mobile</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Support</h4>
              <ul className="space-y-4 text-zinc-400 text-sm">
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">Help Center</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">Safety Tips</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">Contact Us</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">Refund Policy</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Newsletter</h4>
              <p className="text-zinc-400 text-sm mb-4">Get updates on the latest rare accounts.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm flex-1 focus:ring-1 focus:ring-emerald-500 outline-none"
                />
                <button className="bg-emerald-500 px-4 py-2 rounded-xl font-bold text-sm hover:bg-emerald-400 transition-all">
                  Join
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-xs">
            <p>© 2026 GameID Market. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="hover:text-white cursor-pointer">Privacy Policy</span>
              <span className="hover:text-white cursor-pointer">Terms of Service</span>
              <span className="hover:text-white cursor-pointer">Cookie Settings</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
