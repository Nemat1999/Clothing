import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBag, 
  Heart, 
  Sparkles, 
  X, 
  Plus, 
  Minus, 
  Trash2, 
  ChevronRight, 
  Search, 
  ArrowLeft, 
  Check, 
  MessageSquare, 
  Send, 
  Star, 
  Info, 
  CreditCard, 
  CheckCircle, 
  ArrowRight,
  SlidersHorizontal
} from 'lucide-react';
import { Product, CartItem, Message } from './types';

// Curated Luxury Product Collection
const PRODUCTS: Product[] = [
  {
    id: 'men-cashmere',
    name: "Classic Cashmere Sweater",
    description: "Indulge in absolute comfort. Hand-finished from the finest Grade-A cashmere, this minimalist crewneck offers unmatched softness and an impeccable draped fit.",
    price: 220,
    category: 'men',
    image: "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    reviewsCount: 42,
    details: [
      "100% pure Grade-A Mongolian cashmere",
      "Hand-washed, flat-laid dried structure",
      "Ribbed neckline, cuffs, and hem",
      "Relaxed regular fit designed for layering"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Off-White", "Slate Gray", "Warm Oat"],
    stylistTip: "Style this Cashmere crewneck with our Tailored Wool Trousers and clean white leather sneakers for a modern luxury look."
  },
  {
    id: 'men-linen',
    name: "Structured Linen Shirt",
    description: "Crafted from 100% natural European flax, our signature linen shirt features a relaxed silhouette and structured collar that works effortlessly from shore to dinner.",
    price: 120,
    category: 'men',
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800",
    rating: 4.7,
    reviewsCount: 31,
    details: [
      "100% organic European flax linen",
      "Pre-washed for extraordinary softness",
      "Structured spread collar and clean seamless placket",
      "Curved hemline with reinforced side gussets"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Clean White", "Coastal Blue", "Olive Sage"],
    stylistTip: "Wear it unbuttoned over a high-quality ribbed white tank, paired with wide-leg trousers for a casual refined silhouette."
  },
  {
    id: 'men-trousers',
    name: "Tailored Wool Trousers",
    description: "Meticulously tailored from lightweight Italian virgin wool. Featuring a clean flat-front design and an elegant mid-rise that creates a sleek, elongated silhouette.",
    price: 180,
    category: 'men',
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    reviewsCount: 27,
    details: [
      "100% lightweight Italian virgin wool",
      "Tailored straight-leg silhouette with pressed creases",
      "French fly closure with custom horn buttons",
      "Unfinished hems ready for custom tailoring"
    ],
    sizes: ["30", "32", "34", "36"],
    colors: ["Charcoal", "Deep Navy", "Sandstone"],
    stylistTip: "An absolute wardrobe staple. Tuck in a fine-knit silk shirt and finish with black leather loafers for an elevated dinner ensemble."
  },
  {
    id: 'men-trench',
    name: "Minimalist Trench Coat",
    description: "A modern interpretation of the classic trench. Reimagined with clean, seamless lines, a water-resistant technical cotton shell, and an oversized draped frame.",
    price: 350,
    category: 'men',
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    reviewsCount: 18,
    details: [
      "Water-resistant Japanese cotton-nylon blend",
      "Double-breasted hidden closure",
      "Removable self-tie belt with storm flap detailing",
      "Fully lined with premium satin viscose"
    ],
    sizes: ["M", "L", "XL"],
    colors: ["Classic Tan", "Ink Black"],
    stylistTip: "Layer generously over hoodies or cashmere knitwear. Keep it open for a dramatic, flowing silhouette."
  },
  {
    id: 'women-slip',
    name: "Satin Slip Dress",
    description: "An elegant, fluid slip dress with a fluid bias cut that beautifully traces your silhouette. Made from premium eco-lux satin with a subtle liquid shine.",
    price: 195,
    category: 'women',
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    reviewsCount: 54,
    details: [
      "80% Triacetate, 20% recycled polyester satin",
      "V-neckline with adjustable delicate cross-back straps",
      "Bias-cut for a gorgeous, natural liquid-like drape",
      "Mid-calf midi length with clean French seams"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Olive Green", "Midnight Black", "Champagne Gold"],
    stylistTip: "Perfect for transitional wear. Throw an oversized wool blazer over your shoulders for a powerful day-to-night look."
  },
  {
    id: 'women-blazer',
    name: "Oversized Wool Blazer",
    description: "The ultimate power uniform. Tailored from substantial wool-blend twill, this blazer features sculpted boxy shoulders and a relaxed double-breasted buttoning.",
    price: 290,
    category: 'women',
    image: "https://images.unsplash.com/photo-1548624149-f7b31640e1e9?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    reviewsCount: 39,
    details: [
      "70% fine wool, 30% organic cotton blend",
      "Oversized boxy silhouette with subtle shoulder pads",
      "Double-breasted front with real tortoiseshell buttons",
      "Two deep front flap pockets and internal chest pocket"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Classic Black", "Espresso Brown", "Ivory Chalk"],
    stylistTip: "Contrast the structured, boxy silhouette with our Satin Slip Dress or relaxed wide-leg trousers for effortlessly cool proportions."
  },
  {
    id: 'women-cardigan',
    name: "Ribbed Knit Cardigan",
    description: "A cozy ribbed cardigan knit from chunky, organic cotton yarn. Styled with dropping shoulders and real horn buttons for a relaxed, tactile comfort.",
    price: 140,
    category: 'women',
    image: "https://images.unsplash.com/photo-1608063615781-e2ef8c13d114?auto=format&fit=crop&q=80&w=800",
    rating: 4.7,
    reviewsCount: 22,
    details: [
      "100% extra-fine organic cotton yarn",
      "Tactile heavy-weight ribbed knit stitch",
      "Relaxed dropped shoulders with cropped, boxy fit",
      "Chunky horn button front placket"
    ],
    sizes: ["S", "M", "L"],
    colors: ["Warm Oatmeal", "Vanilla Cream", "Soft Charcoal"],
    stylistTip: "Wear it buttoned up as a standalone top paired with high-waisted denim, or layered open over dresses for lazy weekends."
  },
  {
    id: 'women-pants',
    name: "Tailored Wide-Leg Pants",
    description: "High-waisted tailored pants with deep front pleats that release into a fluid, sweeping wide-leg silhouette. Exceptionally comfortable and polished.",
    price: 165,
    category: 'women',
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    reviewsCount: 45,
    details: [
      "75% recycled tencel, 25% organic linen",
      "Ultra-flattering high-waisted design with pleats",
      "Deep side slip pockets and welt back pockets",
      "Fluid, wide-leg cut with elegant floor-skimming hem"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Sand Beige", "Deep Forest", "Pure Alabaster"],
    stylistTip: "Elevate your daily wear. Pair with a fitted bodysuit or a tucked-in structured linen shirt to highlight the high waist."
  },
  {
    id: 'decor-vase',
    name: "Ceramic Ribbed Vase",
    description: "An organic sculptural centerpiece. Hand-ribbed by ceramic artists in Denmark, this vase features a rough matte-chalk texture that looks stunning both empty and styled.",
    price: 65,
    category: 'decor',
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    reviewsCount: 61,
    details: [
      "100% stoneware clay",
      "Hand-formed ribbed exterior with smooth glazed interior",
      "Water-safe, ready for freshly cut branches or dried botanicals",
      "Dimensions: Height 24cm, Width 14cm"
    ],
    colors: ["Matte White", "Chalk Clay", "Smoke Gray"],
    stylistTip: "Place it on a low oak coffee table or concrete console with a single olive branch to create an instant minimalist focal point."
  },
  {
    id: 'decor-cushion',
    name: "Linen Textured Cushion",
    description: "Woven from heavy-weight, slubby Belgian flax linen, this cover brings a highly tactile, organic texture to any bedding arrangement or living space.",
    price: 45,
    category: 'decor',
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&q=80&w=800",
    rating: 4.6,
    reviewsCount: 19,
    details: [
      "100% heavy Belgian flax linen cover",
      "Hidden bottom zipper closure for a clean, seamless look",
      "Woven with natural variations in thread thickness (slub texture)",
      "Does not include insert (fits standard 50x50cm insert)"
    ],
    colors: ["Flax Grey", "Warm Ochre", "Charcoal Slate"],
    stylistTip: "Layer cushions of varying neutral shades (cream, flax, charcoal) on a neutral sofa to add rich visual warmth without color noise."
  },
  {
    id: 'decor-chair',
    name: "Sculptural Bouclé Chair",
    description: "An architectural masterpiece for the home. Features bold, sweeping curves and luxurious, highly-textured cream bouclé fabric that offers an enveloping, cozy hug.",
    price: 680,
    category: 'decor',
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800",
    rating: 5.0,
    reviewsCount: 12,
    details: [
      "Solid beech wood inner frame",
      "Premium, high-pile cozy bouclé textile (wool-cotton blend)",
      "Ergonomically contoured wrap-around backrest",
      "Sturdy padded base with scratch-resistant floor glides"
    ],
    colors: ["Cream White", "Oatmeal Bouclé"],
    stylistTip: "Position as a standalone accent chair in a bedroom corner, or next to a minimalist brass reading light in your primary living space."
  },
  {
    id: 'decor-candle',
    name: "Hand-Poured Soy Candle",
    description: "Fill your sanctuary with a sensory escape. Hand-poured in small batches, featuring a calming woody blend of pure cedarwood, rich amber, and fresh sweet fig.",
    price: 35,
    category: 'decor',
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    reviewsCount: 78,
    details: [
      "100% natural, clean-burning USA soy wax",
      "Infused with organic premium essential oils",
      "Scent profile: Cedarwood, Amber, Moss, Sweet Fig",
      "Amber glass tumbler with minimalist label; 55 hours burn time"
    ],
    colors: ["Amber Glass", "Frosted Clear"],
    stylistTip: "Light 30 minutes before guests arrive. Place on a stone tray next to books or a vase for a highly welcoming visual and aromatic vibe."
  }
];

export default function App() {
  // Storefront navigation state
  const [activeCategory, setActiveCategory] = useState<'all' | 'men' | 'women' | 'decor'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'price-low' | 'price-high'>('popular');

  // Interactive cart & wishlist state (with local storage persistence)
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('aura_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('aura_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // UI state toggles
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isStylistOpen, setIsStylistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');

  // Checkout flow state
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'details' | 'payment' | 'success'>('details');
  const [shippingForm, setShippingForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    phone: ''
  });
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: ''
  });
  const [generatedOrderId, setGeneratedOrderId] = useState('');

  // AI Stylist chat state
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: "Welcome to AURA METROPOLIS. I am Aura, your virtual personal stylist and interior specialist. How may I assist you with curated suggestions, style pairings, or home styling advice today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aura_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Scroll chat to bottom
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isChatLoading]);

  // Handle category filtering and sorting
  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return b.rating - a.rating; // Popular uses rating descending
  });

  // Toggle wishlist item
  const toggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  // Add item to cart
  const addToCart = (product: Product, size?: string, color?: string) => {
    const itemSize = size || (product.sizes ? product.sizes[0] : undefined);
    const itemColor = color || (product.colors ? product.colors[0] : undefined);
    const itemId = `${product.id}-${itemSize || ''}-${itemColor || ''}`;

    setCart(prev => {
      const existing = prev.find(item => item.id === itemId);
      if (existing) {
        return prev.map(item => 
          item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, {
        id: itemId,
        product,
        quantity: 1,
        selectedSize: itemSize,
        selectedColor: itemColor
      }];
    });

    // Elegant feedback: open cart drawer
    setIsCartOpen(true);
    setQuickViewProduct(null); // Close modal if open
  };

  // Modify cart item quantity
  const updateQuantity = (itemId: string, change: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === itemId) {
        const newQty = item.quantity + change;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter((item): item is CartItem => item !== null));
  };

  // Remove item from cart
  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
  };

  // Total items in cart
  const cartTotalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Subtotal price of cart
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  // Handle Quick View activation
  const openQuickView = (product: Product) => {
    setQuickViewProduct(product);
    setSelectedSize(product.sizes ? product.sizes[0] : '');
    setSelectedColor(product.colors ? product.colors[0] : '');
  };

  // AI Stylist chat interaction
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMessageText = chatInput;
    setChatInput('');
    
    const userMessage: Message = {
      role: 'user',
      text: userMessageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setIsChatLoading(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessageText,
          history: messages.slice(-10).map(m => ({ role: m.role, text: m.text })) // Send last 10 messages for context
        })
      });

      const data = await response.json();
      
      if (response.ok && data.text) {
        setMessages(prev => [...prev, {
          role: 'assistant',
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
      } else {
        throw new Error(data.error || 'Stylist is taking a moment to think.');
      }
    } catch (error: any) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: "I apologize, but I am experiencing difficulty connecting with our studio database at the moment. Please feel free to browse our curated shelves in the meantime.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Trigger chat with suggested prompt
  const sendSuggestedPrompt = (promptText: string) => {
    setChatInput(promptText);
    setIsStylistOpen(true);
    // Let state register, then send
    setTimeout(() => {
      const form = document.getElementById('stylist-chat-form') as HTMLFormElement;
      if (form) form.requestSubmit();
    }, 100);
  };

  // Check if a message mentions a particular product and return that product object
  const getMentionedProducts = (text: string): Product[] => {
    return PRODUCTS.filter(product => {
      const nameWords = product.name.toLowerCase();
      // Look for significant substrings of product names (e.g., 'cashmere', 'blazer', 'chair')
      const keywords = nameWords.split(' ');
      return keywords.some(word => word.length > 4 && text.toLowerCase().includes(word));
    });
  };

  // Complete checkout
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkoutStep === 'details') {
      if (!shippingForm.fullName || !shippingForm.email || !shippingForm.address) return;
      setCheckoutStep('payment');
    } else if (checkoutStep === 'payment') {
      if (!paymentForm.cardNumber || !paymentForm.cardExpiry || !paymentForm.cardCvv) return;
      // Mock order complete
      const orderId = `AURA-${Math.floor(100000 + Math.random() * 900000)}`;
      setGeneratedOrderId(orderId);
      setCheckoutStep('success');
      setCart([]); // Clear cart
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-[#E5E5E0] selection:text-[#1C1C1C]" id="store-root">
      
      {/* 1. TOP HEADER / UTILITY BANNER */}
      <div className="bg-[#1C1C1C] text-[#FAF9F6] text-[11px] py-2 text-center tracking-widest uppercase font-medium px-4 flex items-center justify-between md:justify-center md:gap-8" id="promo-bar">
        <span>Complimentary carbon-neutral worldwide delivery on orders over $150</span>
        <button 
          onClick={() => sendSuggestedPrompt("Tell me about your brand aesthetic and collection materials.")}
          className="underline hover:text-[#D1D1CB] transition-colors cursor-pointer text-[10px]"
          id="btn-aesthetic"
        >
          Our Heritage
        </button>
      </div>

      {/* 2. PRIMARY NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/85 backdrop-blur-md border-b border-[#E5E5E0] px-4 md:px-12 py-5 flex items-center justify-between" id="main-navigation">
        <div className="flex items-center gap-12">
          {/* Logo */}
          <button 
            onClick={() => { setIsCheckingOut(false); setActiveCategory('all'); }} 
            className="text-2xl font-display font-bold tracking-[0.25em] text-[#1C1C1C] hover:opacity-80 transition-opacity cursor-pointer uppercase"
            id="btn-logo"
          >
            AURA
          </button>

          {/* Desktop Categories */}
          <nav className="hidden lg:flex items-center gap-8 text-[12px] uppercase tracking-widest font-semibold text-[#666666]" id="desktop-nav">
            <button 
              onClick={() => { setActiveCategory('all'); setIsCheckingOut(false); }}
              className={`hover:text-[#1C1C1C] transition-colors ${activeCategory === 'all' && !isCheckingOut ? 'text-[#1C1C1C] border-b border-[#1C1C1C] pb-1' : ''}`}
              id="nav-all"
            >
              Shop All
            </button>
            <button 
              onClick={() => { setActiveCategory('men'); setIsCheckingOut(false); }}
              className={`hover:text-[#1C1C1C] transition-colors ${activeCategory === 'men' && !isCheckingOut ? 'text-[#1C1C1C] border-b border-[#1C1C1C] pb-1' : ''}`}
              id="nav-men"
            >
              Men
            </button>
            <button 
              onClick={() => { setActiveCategory('women'); setIsCheckingOut(false); }}
              className={`hover:text-[#1C1C1C] transition-colors ${activeCategory === 'women' && !isCheckingOut ? 'text-[#1C1C1C] border-b border-[#1C1C1C] pb-1' : ''}`}
              id="nav-women"
            >
              Women
            </button>
            <button 
              onClick={() => { setActiveCategory('decor'); setIsCheckingOut(false); }}
              className={`hover:text-[#1C1C1C] transition-colors ${activeCategory === 'decor' && !isCheckingOut ? 'text-[#1C1C1C] border-b border-[#1C1C1C] pb-1' : ''}`}
              id="nav-decor"
            >
              Home Decor
            </button>
          </nav>
        </div>

        {/* Icons Utility Block */}
        <div className="flex items-center gap-4 md:gap-6" id="navbar-utilities">
          {/* Search bar input (desktop) */}
          <div className="relative hidden md:block w-48 lg:w-64" id="search-container">
            <input 
              type="text" 
              placeholder="Search curation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FAF9F6] border-b border-[#E5E5E0] focus:border-[#1C1C1C] outline-none text-[13px] py-1 pl-6 pr-4 transition-colors font-medium placeholder-[#A1A19A]"
              id="search-input"
            />
            <Search className="absolute left-0 top-1.5 w-3.5 h-3.5 text-[#A1A19A]" />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-0 top-1.5 text-xs text-[#A1A19A] hover:text-[#1C1C1C]" id="btn-clear-search">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* AI Stylist Button */}
          <button 
            onClick={() => setIsStylistOpen(true)}
            className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold bg-[#1C1C1C] text-[#FAF9F6] px-4 py-2 rounded-full hover:bg-[#333333] transition-colors shadow-sm cursor-pointer"
            id="btn-stylist-toggle"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-[#FFDF7A]" />
            <span className="hidden sm:inline">Ask Aura</span>
          </button>

          {/* Wishlist Button */}
          <div className="relative" id="wishlist-badge">
            <button 
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                // Simply filter to show wishlist items
                setSearchQuery(wishlist.length > 0 ? '' : '__empty__');
                alert(wishlist.length > 0 ? "Filtering view to show your saved items." : "Your wishlist is empty. Tap the heart icons on products to save them.");
              }} 
              className="p-2 text-[#666666] hover:text-[#1C1C1C] transition-colors relative cursor-pointer"
              id="btn-wishlist"
              title="View Wishlist"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'fill-red-500 text-red-500' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 bg-red-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold" id="wishlist-count">
                  {wishlist.length}
                </span>
              )}
            </button>
          </div>

          {/* Shopping Bag Icon */}
          <button 
            onClick={() => setIsCartOpen(true)}
            className="p-2 text-[#666666] hover:text-[#1C1C1C] transition-colors relative cursor-pointer"
            id="btn-cart-toggle"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartTotalItems > 0 && (
              <span className="absolute top-1.5 right-1.5 bg-[#1C1C1C] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold" id="cart-badge-count">
                {cartTotalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* MOBILE SEARCH BAR */}
      <div className="md:hidden px-4 py-3 border-b border-[#E5E5E0] bg-[#FAF9F6]" id="mobile-search">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search our quiet luxury pieces..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#FAF9F6] border-b border-[#E5E5E0] focus:border-[#1C1C1C] outline-none text-[13px] py-1.5 pl-7 pr-7 font-medium placeholder-[#A1A19A]"
            id="mobile-search-input"
          />
          <Search className="absolute left-1 top-2.5 w-4 h-4 text-[#A1A19A]" />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-1 top-2.5 text-xs text-[#A1A19A] hover:text-[#1C1C1C]" id="btn-mobile-clear-search">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 3. MAIN CONTENT SHELF */}
      <main className="flex-1" id="main-content">
        
        {/* VIEW A: STANDARD STOREFRONT VIEW */}
        {!isCheckingOut ? (
          <div>
            
            {/* HERO SPOTLIGHT BANNER */}
            {activeCategory === 'all' && !searchQuery && (
              <div className="relative bg-[#FAF9F6] overflow-hidden py-16 md:py-28 border-b border-[#E5E5E0] px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-12" id="hero-banner">
                {/* Decorative minimal background element */}
                <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#1C1C1C_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                <div className="max-w-2xl relative z-10 space-y-6 text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1C1C1C]/5 rounded-full text-xs uppercase tracking-widest font-bold text-[#666666]">
                    <Sparkles className="w-3 h-3 text-[#1C1C1C]" />
                    <span>The Autumn Collection 2026</span>
                  </div>
                  <h1 className="text-4xl md:text-6xl font-display font-light leading-tight tracking-tight text-[#1C1C1C]" id="hero-title">
                    Quiet Luxury for <br />
                    <span className="font-serif italic font-normal">Living & Wardrobe</span>
                  </h1>
                  <p className="text-sm md:text-base text-[#666666] leading-relaxed max-w-lg font-normal">
                    Thoughtfully selected materials, crafted with architectural precision. Experience the quiet beauty of pure cashmere, raw linen, and organic Scandinavian stoneware.
                  </p>
                  
                  {/* Quick stylist guidance prompt buttons */}
                  <div className="pt-4 flex flex-col sm:flex-row items-center gap-3 justify-center md:justify-start" id="hero-quick-prompts">
                    <button 
                      onClick={() => sendSuggestedPrompt("I need a complete luxury outfit combining men's linen shirt and tailored wool trousers. Give me styling advice.")}
                      className="text-[12px] uppercase tracking-widest font-bold border border-[#1C1C1C] px-5 py-3 hover:bg-[#1C1C1C] hover:text-[#FAF9F6] transition-all rounded-full w-full sm:w-auto cursor-pointer flex items-center justify-center gap-2"
                      id="hero-prompt-1"
                    >
                      <span>Style a Men's Look</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => sendSuggestedPrompt("How should I style the Sculptural Bouclé Chair with the Ceramic Ribbed Vase for my apartment lounge?")}
                      className="text-[12px] uppercase tracking-widest font-bold text-[#666666] hover:text-[#1C1C1C] px-4 py-3 transition-colors cursor-pointer"
                      id="hero-prompt-2"
                    >
                      Interior Inspiration
                    </button>
                  </div>
                </div>

                {/* Hero featured images showcase with rounded corners */}
                <div className="flex items-center gap-4 w-full md:w-auto max-w-lg md:max-w-none" id="hero-showcase">
                  <div className="w-1/2 space-y-4 pt-8">
                    <div className="relative group overflow-hidden rounded-3xl aspect-[3/4] bg-[#E5E5E0] shadow-sm">
                      <img 
                        src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600" 
                        alt="Minimalist Silk Slip Dress" 
                        className="object-cover w-full h-full scale-100 group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/10"></div>
                    </div>
                  </div>
                  <div className="w-1/2 space-y-4">
                    <div className="relative group overflow-hidden rounded-3xl aspect-[3/4] bg-[#E5E5E0] shadow-sm">
                      <img 
                        src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=600" 
                        alt="Sculptural Bouclé Accent Chair" 
                        className="object-cover w-full h-full scale-100 group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/10"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* PRODUCT SHELF / COLLECTION CONTROL BAR */}
            <div className="max-w-7xl mx-auto px-4 md:px-12 pt-12 pb-24" id="collection-grid-container">
              
              {/* Category info title */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5E5E0] mb-8" id="grid-controls">
                <div>
                  <h2 className="text-2xl md:text-3xl font-display font-light uppercase tracking-widest text-[#1C1C1C]">
                    {activeCategory === 'all' ? 'All Curated Pieces' : `${activeCategory}'s collection`}
                  </h2>
                  <p className="text-xs text-[#666666] tracking-widest uppercase mt-2 font-medium">
                    Showing {filteredProducts.length} premium designs
                  </p>
                </div>

                {/* Filters, Search count & Sorting */}
                <div className="flex flex-wrap items-center gap-4" id="grid-sorting-block">
                  {/* Sorting dropdown */}
                  <div className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-semibold text-[#666666] bg-[#E5E5E0]/40 px-3 py-2 rounded-lg" id="sort-dropdown">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#1C1C1C]" />
                    <span>Sort By:</span>
                    <select 
                      value={sortBy} 
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="bg-transparent border-none outline-none text-[#1C1C1C] cursor-pointer font-bold ml-1 focus:ring-0"
                      id="select-sort"
                    >
                      <option value="popular">Curator's Choice</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* EMPTY GRID FALLBACK */}
              {filteredProducts.length === 0 && (
                <div className="text-center py-20 px-4 space-y-4" id="empty-results">
                  <div className="w-12 h-12 bg-[#E5E5E0] rounded-full flex items-center justify-center mx-auto">
                    <Search className="w-5 h-5 text-[#666666]" />
                  </div>
                  <h3 className="text-lg font-display text-[#1C1C1C] uppercase tracking-widest">No matching curation found</h3>
                  <p className="text-sm text-[#666666] max-w-sm mx-auto">
                    We could not find items matching your filters. Try describing what you are looking for to our AURA AI stylist instead.
                  </p>
                  <button 
                    onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                    className="text-xs uppercase tracking-widest font-bold bg-[#1C1C1C] text-white px-6 py-3 rounded-full hover:bg-[#333333] transition-colors cursor-pointer"
                    id="btn-reset-filters"
                  >
                    Reset Collection Filter
                  </button>
                </div>
              )}

              {/* PRODUCT GRID - STRICT REQUIREMENT: IMAGE BOXES MUST BE ROUNDED CORNER */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12" id="products-catalog-grid">
                {filteredProducts.map((product) => {
                  const isWishlisted = wishlist.includes(product.id);
                  return (
                    <article 
                      key={product.id} 
                      className="group flex flex-col justify-between"
                      id={`product-card-${product.id}`}
                    >
                      <div className="space-y-4 relative">
                        {/* Image Box Container - STRICT COMPLIANCE: ROUNDED-2XL / CORNERS */}
                        <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-[#E5E5E0] shadow-sm" id={`img-container-${product.id}`}>
                          <img 
                            src={product.image} 
                            alt={product.name} 
                            className="object-cover w-full h-full scale-100 group-hover:scale-105 transition-transform duration-700"
                            referrerPolicy="no-referrer"
                          />
                          
                          {/* Wishlist Heart Overlay */}
                          <button 
                            onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                            className="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white rounded-full text-[#1C1C1C] hover:scale-110 transition-all shadow-sm cursor-pointer"
                            id={`btn-wishlist-${product.id}`}
                            title="Save to Wishlist"
                          >
                            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-[#1C1C1C]'}`} />
                          </button>

                          {/* Quick View Button overlay on hover (desktop only) */}
                          <div className="absolute inset-x-0 bottom-4 px-4 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
                            <button 
                              onClick={() => openQuickView(product)}
                              className="w-full bg-[#FAF9F6]/95 hover:bg-white text-[#1C1C1C] font-semibold text-xs tracking-widest uppercase py-3 rounded-xl shadow-md transition-colors cursor-pointer"
                              id={`btn-quick-view-${product.id}`}
                            >
                              Quick View
                            </button>
                          </div>
                        </div>

                        {/* Product Information */}
                        <div className="space-y-1.5 cursor-pointer" onClick={() => openQuickView(product)}>
                          <div className="flex items-center justify-between">
                            <h3 className="font-display text-base text-[#1C1C1C] font-semibold tracking-wide hover:underline">
                              {product.name}
                            </h3>
                            <span className="font-mono text-sm font-semibold text-[#1C1C1C]">
                              ${product.price}
                            </span>
                          </div>
                          
                          <p className="text-[12px] text-[#666666] line-clamp-2 leading-relaxed">
                            {product.description}
                          </p>
                        </div>
                      </div>

                      {/* Interactive Footer buttons for mobile and accessibility */}
                      <div className="mt-4 flex items-center gap-2">
                        {/* Mobile tap quick view */}
                        <button 
                          onClick={() => openQuickView(product)}
                          className="md:hidden flex-1 border border-[#E5E5E0] text-[#1C1C1C] hover:border-[#1C1C1C] py-2.5 rounded-xl text-xs uppercase tracking-widest font-bold transition-colors cursor-pointer"
                          id={`btn-mob-view-${product.id}`}
                        >
                          Details
                        </button>
                        <button 
                          onClick={() => addToCart(product)}
                          className="flex-1 bg-[#1C1C1C] text-white hover:bg-[#333333] py-2.5 rounded-xl text-xs uppercase tracking-widest font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                          id={`btn-add-cart-${product.id}`}
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add to Cart</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
            
            {/* BRAND MANIFESTO (PRO-MINIMALISM) */}
            <section className="bg-[#E5E5E0]/30 py-20 px-6 border-t border-[#E5E5E0]" id="brand-manifesto">
              <div className="max-w-4xl mx-auto text-center space-y-8">
                <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#666666]">Manifesto of Quiet Luxury</span>
                <p className="text-2xl md:text-3xl font-display font-light leading-relaxed text-[#1C1C1C]">
                  "We believe that true sophistication is silent. It lives in the drape of sustainable cashmere, the cool breeze of biological linen, and the curves of clay. We design for a slow life, curated to endure generations."
                </p>
                <div className="w-12 h-[1px] bg-[#1C1C1C] mx-auto"></div>
                <div className="flex items-center justify-center gap-8 text-[11px] uppercase tracking-widest font-bold text-[#666666]" id="manifesto-pillars">
                  <span>Carbon Neutral</span>
                  <span>•</span>
                  <span>Pure Organic Raw Fibers</span>
                  <span>•</span>
                  <span>Handcrafted Heritage</span>
                </div>
              </div>
            </section>
          </div>
        ) : (
          
          /* VIEW B: MINIMALIST CHECKOUT STEPS VIEW */
          <div className="max-w-4xl mx-auto px-4 py-12 md:py-20" id="checkout-container">
            {/* Header / Return Button */}
            <button 
              onClick={() => setIsCheckingOut(false)}
              className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-[#666666] hover:text-[#1C1C1C] mb-8 cursor-pointer"
              id="btn-checkout-back"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Curation</span>
            </button>

            {/* Steps Timeline Header */}
            <div className="flex items-center justify-between border-b border-[#E5E5E0] pb-6 mb-10" id="checkout-timeline">
              <div className="flex items-center gap-3">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${checkoutStep === 'details' ? 'bg-[#1C1C1C] text-[#FAF9F6]' : 'bg-[#E5E5E0] text-[#666666]'}`}>1</span>
                <span className={`text-xs uppercase tracking-widest font-bold ${checkoutStep === 'details' ? 'text-[#1C1C1C]' : 'text-[#666666]'}`}>Delivery Address</span>
              </div>
              <div className="w-12 h-[1px] bg-[#E5E5E0]"></div>
              <div className="flex items-center gap-3">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${checkoutStep === 'payment' ? 'bg-[#1C1C1C] text-[#FAF9F6]' : 'bg-[#E5E5E0] text-[#666666]'}`}>2</span>
                <span className={`text-xs uppercase tracking-widest font-bold ${checkoutStep === 'payment' ? 'text-[#1C1C1C]' : 'text-[#666666]'}`}>Payment Protocol</span>
              </div>
              <div className="w-12 h-[1px] bg-[#E5E5E0]"></div>
              <div className="flex items-center gap-3">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${checkoutStep === 'success' ? 'bg-green-600 text-[#FAF9F6]' : 'bg-[#E5E5E0] text-[#666666]'}`}>✓</span>
                <span className={`text-xs uppercase tracking-widest font-bold ${checkoutStep === 'success' ? 'text-green-700' : 'text-[#666666]'}`}>Confirmation</span>
              </div>
            </div>

            {checkoutStep !== 'success' ? (
              <div className="grid grid-cols-1 md:grid-cols-5 gap-12" id="checkout-form-split">
                
                {/* Left Form Panel */}
                <form onSubmit={handleCheckoutSubmit} className="md:col-span-3 space-y-6" id="checkout-active-form">
                  {checkoutStep === 'details' ? (
                    <div className="space-y-4" id="shipping-fields">
                      <h3 className="text-xl font-display uppercase tracking-widest text-[#1C1C1C] mb-4">Shipping Destination</h3>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-wider font-bold text-[#666666]">Recipient Full Name *</label>
                        <input 
                          type="text" 
                          required
                          value={shippingForm.fullName}
                          onChange={(e) => setShippingForm(prev => ({ ...prev, fullName: e.target.value }))}
                          placeholder="Lord/Lady Arthur Wellesley"
                          className="w-full bg-[#FAF9F6] border border-[#E5E5E0] focus:border-[#1C1C1C] rounded-xl outline-none text-sm p-3.5 transition-colors"
                          id="ship-fullname"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider font-bold text-[#666666]">Email Address *</label>
                          <input 
                            type="email" 
                            required
                            value={shippingForm.email}
                            onChange={(e) => setShippingForm(prev => ({ ...prev, email: e.target.value }))}
                            placeholder="curator@aura-metropolis.com"
                            className="w-full bg-[#FAF9F6] border border-[#E5E5E0] focus:border-[#1C1C1C] rounded-xl outline-none text-sm p-3.5 transition-colors"
                            id="ship-email"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider font-bold text-[#666666]">Phone Contact *</label>
                          <input 
                            type="tel" 
                            required
                            value={shippingForm.phone}
                            onChange={(e) => setShippingForm(prev => ({ ...prev, phone: e.target.value }))}
                            placeholder="+1 555 241 530"
                            className="w-full bg-[#FAF9F6] border border-[#E5E5E0] focus:border-[#1C1C1C] rounded-xl outline-none text-sm p-3.5 transition-colors"
                            id="ship-phone"
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-wider font-bold text-[#666666]">Street Address *</label>
                        <input 
                          type="text" 
                          required
                          value={shippingForm.address}
                          onChange={(e) => setShippingForm(prev => ({ ...prev, address: e.target.value }))}
                          placeholder="12 Belgravia Mews S, Belgravia"
                          className="w-full bg-[#FAF9F6] border border-[#E5E5E0] focus:border-[#1C1C1C] rounded-xl outline-none text-sm p-3.5 transition-colors"
                          id="ship-address"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider font-bold text-[#666666]">City *</label>
                          <input 
                            type="text" 
                            required
                            value={shippingForm.city}
                            onChange={(e) => setShippingForm(prev => ({ ...prev, city: e.target.value }))}
                            placeholder="London"
                            className="w-full bg-[#FAF9F6] border border-[#E5E5E0] focus:border-[#1C1C1C] rounded-xl outline-none text-sm p-3.5 transition-colors"
                            id="ship-city"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider font-bold text-[#666666]">ZIP / Postal Code *</label>
                          <input 
                            type="text" 
                            required
                            value={shippingForm.zipCode}
                            onChange={(e) => setShippingForm(prev => ({ ...prev, zipCode: e.target.value }))}
                            placeholder="SW1X 8JW"
                            className="w-full bg-[#FAF9F6] border border-[#E5E5E0] focus:border-[#1C1C1C] rounded-xl outline-none text-sm p-3.5 transition-colors"
                            id="ship-zip"
                          />
                        </div>
                      </div>

                      <button 
                        type="submit"
                        className="w-full bg-[#1C1C1C] text-[#FAF9F6] py-4 rounded-xl text-xs uppercase tracking-widest font-bold hover:bg-[#333333] transition-colors mt-6 cursor-pointer flex items-center justify-center gap-2"
                        id="btn-to-payment"
                      >
                        <span>Proceed to Secure Payment</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4" id="payment-fields">
                      <h3 className="text-xl font-display uppercase tracking-widest text-[#1C1C1C] mb-4">Payment Information</h3>
                      
                      {/* Premium card design preview */}
                      <div className="bg-gradient-to-tr from-[#1C1C1C] to-[#3A3A35] text-white p-6 rounded-2xl shadow-lg relative overflow-hidden aspect-[1.586/1] w-full max-w-sm mb-6" id="credit-card-preview">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
                        <div className="flex justify-between items-start">
                          <span className="text-[10px] tracking-[0.25em] font-bold opacity-75 uppercase">AURA METROPOLIS SIGNATURE</span>
                          <CreditCard className="w-8 h-8 text-white/50" />
                        </div>
                        <div className="mt-8">
                          <span className="font-mono text-lg tracking-[0.15em] block">
                            {paymentForm.cardNumber || '•••• •••• •••• ••••'}
                          </span>
                        </div>
                        <div className="flex justify-between items-end mt-6">
                          <div>
                            <span className="text-[8px] uppercase tracking-widest opacity-50 block">Cardholder</span>
                            <span className="text-xs font-semibold tracking-wide block uppercase">
                              {paymentForm.cardName || 'YOUR NAME'}
                            </span>
                          </div>
                          <div>
                            <span className="text-[8px] uppercase tracking-widest opacity-50 block">Expiry</span>
                            <span className="font-mono text-xs block">
                              {paymentForm.cardExpiry || 'MM/YY'}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-wider font-bold text-[#666666]">Cardholder Name *</label>
                        <input 
                          type="text" 
                          required
                          value={paymentForm.cardName}
                          onChange={(e) => setPaymentForm(prev => ({ ...prev, cardName: e.target.value }))}
                          placeholder="Lord Arthur Wellesley"
                          className="w-full bg-[#FAF9F6] border border-[#E5E5E0] focus:border-[#1C1C1C] rounded-xl outline-none text-sm p-3.5 transition-colors"
                          id="pay-cardname"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-wider font-bold text-[#666666]">Credit Card Number *</label>
                        <input 
                          type="text" 
                          required
                          maxLength={19}
                          value={paymentForm.cardNumber}
                          onChange={(e) => {
                            // Basic format spaces
                            const val = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
                            setPaymentForm(prev => ({ ...prev, cardNumber: val }));
                          }}
                          placeholder="4111 2222 3333 4444"
                          className="w-full bg-[#FAF9F6] border border-[#E5E5E0] focus:border-[#1C1C1C] rounded-xl outline-none text-sm p-3.5 transition-colors"
                          id="pay-cardnumber"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider font-bold text-[#666666]">Expiry Date *</label>
                          <input 
                            type="text" 
                            required
                            maxLength={5}
                            value={paymentForm.cardExpiry}
                            onChange={(e) => {
                              let val = e.target.value;
                              if (val.length === 2 && !val.includes('/')) {
                                val += '/';
                              }
                              setPaymentForm(prev => ({ ...prev, cardExpiry: val }));
                            }}
                            placeholder="MM/YY"
                            className="w-full bg-[#FAF9F6] border border-[#E5E5E0] focus:border-[#1C1C1C] rounded-xl outline-none text-sm p-3.5 transition-colors text-center"
                            id="pay-cardexpiry"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-wider font-bold text-[#666666]">CVV Code *</label>
                          <input 
                            type="password" 
                            required
                            maxLength={4}
                            value={paymentForm.cardCvv}
                            onChange={(e) => setPaymentForm(prev => ({ ...prev, cardCvv: e.target.value }))}
                            placeholder="•••"
                            className="w-full bg-[#FAF9F6] border border-[#E5E5E0] focus:border-[#1C1C1C] rounded-xl outline-none text-sm p-3.5 transition-colors text-center"
                            id="pay-cardcvv"
                          />
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4">
                        <button 
                          type="button"
                          onClick={() => setCheckoutStep('details')}
                          className="w-1/3 border border-[#E5E5E0] text-[#666666] hover:border-[#1C1C1C] hover:text-[#1C1C1C] py-4 rounded-xl text-xs uppercase tracking-widest font-bold transition-colors cursor-pointer"
                          id="btn-back-to-details"
                        >
                          Back
                        </button>
                        <button 
                          type="submit"
                          className="w-2/3 bg-[#1C1C1C] text-[#FAF9F6] py-4 rounded-xl text-xs uppercase tracking-widest font-bold hover:bg-[#333333] transition-colors cursor-pointer flex items-center justify-center gap-2"
                          id="btn-submit-order"
                        >
                          <span>Confirm & Complete Order</span>
                          <Check className="w-4 h-4 text-green-400" />
                        </button>
                      </div>
                    </div>
                  )}
                </form>

                {/* Right Summary Sidebar */}
                <aside className="md:col-span-2 space-y-6" id="checkout-summary-sidebar">
                  <div className="bg-[#E5E5E0]/20 p-6 rounded-2xl border border-[#E5E5E0]/40 space-y-6" id="order-summary-box">
                    <h3 className="text-sm uppercase tracking-[0.2em] font-bold text-[#1C1C1C] border-b border-[#E5E5E0] pb-3">Your Selection</h3>
                    
                    {/* Cart products inside checkout */}
                    <div className="max-h-64 overflow-y-auto space-y-4 pr-1" id="checkout-cart-items-list">
                      {cart.length === 0 ? (
                        <p className="text-xs text-[#666666]">No items selected.</p>
                      ) : (
                        cart.map((item) => (
                          <div key={item.id} className="flex items-center gap-4 justify-between" id={`checkout-summary-item-${item.id}`}>
                            <div className="flex items-center gap-3">
                              {/* Thumbnail rounded corner compliance */}
                              <div className="w-12 h-16 bg-[#E5E5E0] rounded-lg overflow-hidden flex-shrink-0" id={`checkout-item-thumb-${item.id}`}>
                                <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              </div>
                              <div className="text-left">
                                <h4 className="text-xs font-bold text-[#1C1C1C] line-clamp-1">{item.product.name}</h4>
                                <p className="text-[10px] text-[#666666] uppercase tracking-wider mt-0.5">
                                  Qty: {item.quantity} {item.selectedSize ? `• Sz: ${item.selectedSize}` : ''}
                                </p>
                              </div>
                            </div>
                            <span className="font-mono text-xs font-bold text-[#1C1C1C]">${item.product.price * item.quantity}</span>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Summary math */}
                    <div className="border-t border-[#E5E5E0] pt-4 space-y-2 text-xs" id="checkout-math">
                      <div className="flex justify-between text-[#666666]">
                        <span>Curation Subtotal</span>
                        <span className="font-mono">${cartSubtotal}</span>
                      </div>
                      <div className="flex justify-between text-[#666666]">
                        <span>Worldwide Express Delivery</span>
                        <span className="uppercase font-bold text-green-600">Complimentary</span>
                      </div>
                      <div className="flex justify-between text-[#666666]">
                        <span>Carbon-Neutral Offset</span>
                        <span className="uppercase font-bold text-green-600">Included</span>
                      </div>
                      <div className="flex justify-between text-base font-bold text-[#1C1C1C] border-t border-[#E5E5E0] pt-4 mt-2">
                        <span>Total Due</span>
                        <span className="font-mono">${cartSubtotal}</span>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
            ) : (
              
              /* CHECKOUT SUCCESS PAGE */
              <div className="text-center py-16 px-4 space-y-8" id="checkout-success-panel">
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto shadow-sm" id="success-checkmark">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                
                <div className="space-y-3">
                  <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-green-700">Order Dispatched Safely</span>
                  <h2 className="text-3xl md:text-4xl font-display font-light text-[#1C1C1C]">Thank you for your purchase.</h2>
                  <p className="text-sm text-[#666666] max-w-lg mx-auto leading-relaxed">
                    We have successfully captured your transaction. Your curated items are being hand-packed inside our signature linen gift boxes. A confirmation email has been dispatched to <span className="font-semibold text-[#1C1C1C]">{shippingForm.email}</span>.
                  </p>
                </div>

                <div className="bg-[#E5E5E0]/30 p-6 rounded-2xl max-w-md mx-auto space-y-2 text-left" id="order-details-card">
                  <div className="flex justify-between text-xs text-[#666666]">
                    <span>Reference Code:</span>
                    <span className="font-mono font-bold text-[#1C1C1C]">{generatedOrderId}</span>
                  </div>
                  <div className="flex justify-between text-xs text-[#666666]">
                    <span>Delivery Address:</span>
                    <span className="font-medium text-[#1C1C1C] text-right">{shippingForm.address}, {shippingForm.city}</span>
                  </div>
                  <div className="flex justify-between text-xs text-[#666666]">
                    <span>Carbon-Neutral Offset:</span>
                    <span className="text-green-700 font-bold uppercase tracking-wider">0.00kg Net Emissions</span>
                  </div>
                </div>

                {/* Return and style advice suggestions */}
                <div className="pt-4 flex flex-col sm:flex-row items-center gap-4 justify-center" id="success-actions">
                  <button 
                    onClick={() => { setIsCheckingOut(false); setCheckoutStep('details'); }}
                    className="w-full sm:w-auto bg-[#1C1C1C] text-[#FAF9F6] px-8 py-3.5 rounded-xl text-xs uppercase tracking-widest font-bold hover:bg-[#333333] transition-colors cursor-pointer"
                    id="btn-success-shop"
                  >
                    Continue Browsing Curation
                  </button>
                  <button 
                    onClick={() => sendSuggestedPrompt(`Suggest accessory combinations or styling pairings for the items in my order reference: ${generatedOrderId}.`)}
                    className="w-full sm:w-auto border border-[#1C1C1C] text-[#1C1C1C] px-8 py-3.5 rounded-xl text-xs uppercase tracking-widest font-bold hover:bg-[#1C1C1C] hover:text-[#FAF9F6] transition-all cursor-pointer flex items-center justify-center gap-2"
                    id="btn-success-advice"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-yellow-600" />
                    <span>Get Stylist's Post-Purchase Tips</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* 4. MODAL DRAWER: SHOPPING CART SLIDE-OVER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" id="modal-cart-overlay">
          {/* Backdrop blur */}
          <div className="absolute inset-0 bg-[#1C1C1C]/40 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)}></div>
          
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10" id="cart-drawer-container">
            <div className="w-screen max-w-md bg-[#FAF9F6] border-l border-[#E5E5E0] shadow-2xl flex flex-col h-full" id="cart-drawer-card">
              
              {/* Header */}
              <div className="px-6 py-6 border-b border-[#E5E5E0] flex items-center justify-between" id="cart-header">
                <h2 className="text-lg font-display uppercase tracking-widest text-[#1C1C1C] flex items-center gap-2">
                  <ShoppingBag className="w-4.5 h-4.5" />
                  <span>Cart Collection ({cartTotalItems})</span>
                </h2>
                <button 
                  onClick={() => setIsCartOpen(false)} 
                  className="p-1.5 hover:bg-[#E5E5E0] rounded-full text-[#666666] hover:text-[#1C1C1C] transition-colors cursor-pointer"
                  id="btn-close-cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6" id="cart-items-wrapper">
                {cart.length === 0 ? (
                  <div className="text-center py-20 space-y-4" id="cart-empty-state">
                    <ShoppingBag className="w-10 h-10 text-[#A1A19A] mx-auto opacity-50" />
                    <p className="text-sm font-display text-[#1C1C1C] uppercase tracking-widest">Your canvas is blank</p>
                    <p className="text-xs text-[#666666] max-w-xs mx-auto">
                      Explore our Men's wardrobe, Women's silks, and handmade Scandinavian decor to add high-quality pieces to your basket.
                    </p>
                    <button 
                      onClick={() => { setIsCartOpen(false); setIsCheckingOut(false); }}
                      className="text-[10px] uppercase tracking-widest font-bold bg-[#1C1C1C] text-white px-5 py-3 rounded-full hover:bg-[#333333] transition-colors cursor-pointer"
                      id="btn-empty-cart-browse"
                    >
                      Start Exploring
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex gap-4 pb-6 border-b border-[#E5E5E0]/60 last:border-0" id={`cart-row-${item.id}`}>
                      {/* Thumbnail rounded corner compliant */}
                      <div className="w-20 h-24 bg-[#E5E5E0] rounded-xl overflow-hidden flex-shrink-0 relative shadow-sm" id={`cart-row-img-${item.id}`}>
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      
                      <div className="flex-1 flex flex-col justify-between" id={`cart-row-details-${item.id}`}>
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="text-xs font-bold text-[#1C1C1C] hover:underline cursor-pointer" onClick={() => openQuickView(item.product)}>
                              {item.product.name}
                            </h3>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-[#A1A19A] hover:text-red-500 transition-colors p-1 cursor-pointer"
                              id={`btn-remove-item-${item.id}`}
                              title="Delete Item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-2 text-[10px] text-[#666666] uppercase tracking-wider mt-1 font-medium">
                            {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                            {item.selectedSize && item.selectedColor && <span>•</span>}
                            {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                          </div>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-[#E5E5E0] rounded-lg" id={`qty-counter-${item.id}`}>
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1.5 text-[#666666] hover:text-[#1C1C1C] hover:bg-[#E5E5E0]/40 transition-colors cursor-pointer"
                              id={`btn-dec-${item.id}`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-mono text-xs font-bold px-3 text-[#1C1C1C]">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-1.5 text-[#666666] hover:text-[#1C1C1C] hover:bg-[#E5E5E0]/40 transition-colors cursor-pointer"
                              id={`btn-inc-${item.id}`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-mono text-xs font-bold text-[#1C1C1C]">${item.product.price * item.quantity}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer subtotal checkout triggers */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-[#E5E5E0] bg-[#E5E5E0]/20 space-y-4" id="cart-footer">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-[#666666]">
                      <span>Packaging Protocol</span>
                      <span className="font-semibold text-[#1C1C1C]">Linen Gift Box</span>
                    </div>
                    <div className="flex justify-between text-xs text-[#666666]">
                      <span>Worldwide Delivery</span>
                      <span className="font-semibold text-green-700">Complimentary</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-[#1C1C1C] border-t border-[#E5E5E0] pt-3 mt-1">
                      <span className="uppercase tracking-widest text-xs">Curation Subtotal</span>
                      <span className="font-mono text-base">${cartSubtotal}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      setIsCartOpen(false);
                      setIsCheckingOut(true);
                      setCheckoutStep('details');
                    }}
                    className="w-full bg-[#1C1C1C] text-white hover:bg-[#333333] py-4 rounded-xl text-xs uppercase tracking-widest font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    id="btn-checkout-protocol"
                  >
                    <span>Proceed to Delivery Protocol</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 5. MODAL DRAWER: AURA AI PERSONAL STYLIST CHAT */}
      {isStylistOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" id="modal-stylist-overlay">
          {/* Backdrop blur */}
          <div className="absolute inset-0 bg-[#1C1C1C]/40 backdrop-blur-sm transition-opacity" onClick={() => setIsStylistOpen(false)}></div>
          
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10" id="stylist-drawer-container">
            <div className="w-screen max-w-lg bg-[#FAF9F6] border-l border-[#E5E5E0] shadow-2xl flex flex-col h-full" id="stylist-drawer-card">
              
              {/* Header */}
              <div className="px-6 py-5 border-b border-[#E5E5E0] bg-[#1C1C1C] text-[#FAF9F6] flex items-center justify-between" id="stylist-header">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse"></div>
                  <div>
                    <h2 className="text-sm font-display uppercase tracking-widest font-bold text-white flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#FFDF7A]" />
                      <span>AURA virtual stylist</span>
                    </h2>
                    <span className="text-[10px] text-[#A1A19A] tracking-wider uppercase">Powered by Gemini AI Studio</span>
                  </div>
                </div>
                <button 
                  onClick={() => setIsStylistOpen(false)} 
                  className="p-1.5 hover:bg-white/10 rounded-full text-[#A1A19A] hover:text-white transition-colors cursor-pointer"
                  id="btn-close-stylist"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Chat messages viewport */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6" id="stylist-messages-box">
                {messages.map((msg, index) => {
                  const isAssistant = msg.role === 'assistant';
                  const mentioned = isAssistant ? getMentionedProducts(msg.text) : [];
                  
                  return (
                    <div 
                      key={index} 
                      className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'}`}
                      id={`chat-message-${index}`}
                    >
                      <div className="flex items-center gap-1.5 mb-1 text-[10px] text-[#666666] uppercase tracking-wider font-bold">
                        <span>{isAssistant ? 'AURA Stylist' : 'You'}</span>
                        <span>•</span>
                        <span>{msg.timestamp}</span>
                      </div>
                      
                      <div className={`p-4 rounded-2xl max-w-[85%] text-sm leading-relaxed ${isAssistant ? 'bg-[#E5E5E0]/30 text-[#1C1C1C] rounded-tl-none border border-[#E5E5E0]/60' : 'bg-[#1C1C1C] text-[#FAF9F6] rounded-tr-none font-medium'}`}>
                        {msg.text}
                      </div>

                      {/* Mentioned Product Suggestion Boxes inside Chat */}
                      {isAssistant && mentioned.length > 0 && (
                        <div className="mt-3 space-y-2 w-full max-w-[85%]" id={`chat-mention-list-${index}`}>
                          <span className="text-[9px] uppercase tracking-wider font-bold text-[#666666] block">Aura Recommends:</span>
                          {mentioned.map(product => (
                            <div 
                              key={product.id} 
                              onClick={() => {
                                setIsStylistOpen(false);
                                openQuickView(product);
                              }}
                              className="flex items-center gap-3 bg-white hover:bg-[#FAF9F6] p-2.5 rounded-xl border border-[#E5E5E0] shadow-sm cursor-pointer transition-colors"
                              id={`chat-mention-item-${product.id}`}
                            >
                              <div className="w-10 h-12 rounded-lg bg-[#E5E5E0] overflow-hidden flex-shrink-0" id={`chat-mention-img-${product.id}`}>
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              </div>
                              <div className="flex-1 text-left">
                                <h4 className="text-xs font-bold text-[#1C1C1C] line-clamp-1">{product.name}</h4>
                                <span className="font-mono text-[11px] text-[#666666] block">${product.price}</span>
                              </div>
                              <ChevronRight className="w-4 h-4 text-[#A1A19A]" />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                {isChatLoading && (
                  <div className="flex flex-col items-start" id="chat-loading-placeholder">
                    <span className="text-[10px] text-[#666666] uppercase tracking-wider font-bold mb-1">Aura is drawing inspiration...</span>
                    <div className="bg-[#E5E5E0]/30 border border-[#E5E5E0]/60 p-4 rounded-2xl rounded-tl-none max-w-[85%] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#1C1C1C] animate-bounce delay-100"></span>
                      <span className="w-2 h-2 rounded-full bg-[#1C1C1C] animate-bounce delay-200"></span>
                      <span className="w-2 h-2 rounded-full bg-[#1C1C1C] animate-bounce delay-300"></span>
                    </div>
                  </div>
                )}
                <div ref={chatBottomRef}></div>
              </div>

              {/* Suggested conversation starters */}
              <div className="px-6 py-3 bg-[#E5E5E0]/10 border-t border-[#E5E5E0] overflow-x-auto flex gap-2 whitespace-nowrap" id="chat-starters">
                <button 
                  onClick={() => setChatInput("What would go well with the Silk Satin Slip Dress?")}
                  className="bg-white border border-[#E5E5E0] hover:border-[#1C1C1C] text-[11px] px-3.5 py-1.5 rounded-full text-[#666666] hover:text-[#1C1C1C] font-semibold cursor-pointer"
                  id="starter-1"
                >
                  Pairing for Silk Dress
                </button>
                <button 
                  onClick={() => setChatInput("Tell me why the Sculptural Bouclé Chair is worth the investment.")}
                  className="bg-white border border-[#E5E5E0] hover:border-[#1C1C1C] text-[11px] px-3.5 py-1.5 rounded-full text-[#666666] hover:text-[#1C1C1C] font-semibold cursor-pointer"
                  id="starter-2"
                >
                  Bouclé Chair Craftsmanship
                </button>
                <button 
                  onClick={() => setChatInput("I want a cohesive home decor scheme. Recommend what matches.")}
                  className="bg-white border border-[#E5E5E0] hover:border-[#1C1C1C] text-[11px] px-3.5 py-1.5 rounded-full text-[#666666] hover:text-[#1C1C1C] font-semibold cursor-pointer"
                  id="starter-3"
                >
                  Cohesive Interior Scheme
                </button>
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleSendMessage} id="stylist-chat-form" className="p-4 border-t border-[#E5E5E0] flex gap-2 bg-[#FAF9F6]">
                <input 
                  type="text"
                  placeholder="Ask about materials, style combinations, decor..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="flex-1 bg-white border border-[#E5E5E0] focus:border-[#1C1C1C] rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                  id="chat-input-field"
                />
                <button 
                  type="submit"
                  disabled={!chatInput.trim() || isChatLoading}
                  className="bg-[#1C1C1C] text-white p-3 rounded-xl hover:bg-[#333333] transition-colors disabled:opacity-30 cursor-pointer"
                  id="btn-send-message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* 6. MODAL OVERLAY: PRODUCT QUICK VIEW DETAILED MODAL */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 md:p-10" id="product-quick-view-overlay">
          {/* Backdrop blur */}
          <div className="fixed inset-0 bg-[#1C1C1C]/45 backdrop-blur-sm transition-opacity" onClick={() => setQuickViewProduct(null)}></div>
          
          {/* Modal Card content box */}
          <div className="bg-[#FAF9F6] border border-[#E5E5E0] w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl relative z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible" id="quick-view-card">
            
            {/* Dismiss cross */}
            <button 
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-4 right-4 z-20 p-2 bg-white/90 hover:bg-white rounded-full text-[#1C1C1C] shadow-sm cursor-pointer"
              id="btn-close-quick-view"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Product Image Section - Rounded corners on outer edges */}
            <div className="w-full md:w-1/2 bg-[#E5E5E0] overflow-hidden aspect-[3/4] md:aspect-auto" id="quick-view-img-panel">
              <img 
                src={quickViewProduct.image} 
                alt={quickViewProduct.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Product description & selections panel */}
            <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-between space-y-6 overflow-y-auto max-h-[50vh] md:max-h-none" id="quick-view-details-panel">
              <div className="space-y-4">
                {/* Category & Stars */}
                <div className="flex items-center justify-between text-xs uppercase tracking-widest font-semibold text-[#666666]">
                  <span>{quickViewProduct.category === 'decor' ? 'Interior Decor' : `${quickViewProduct.category}'s wear`}</span>
                  <div className="flex items-center gap-1 text-[#1C1C1C]">
                    <Star className="w-3.5 h-3.5 fill-current text-[#1C1C1C]" />
                    <span className="font-mono">{quickViewProduct.rating}</span>
                    <span className="opacity-50">({quickViewProduct.reviewsCount})</span>
                  </div>
                </div>

                <h1 className="text-2xl md:text-3xl font-display font-light text-[#1C1C1C] leading-snug uppercase tracking-wide">
                  {quickViewProduct.name}
                </h1>
                
                <span className="font-mono text-xl font-bold text-[#1C1C1C] block">
                  ${quickViewProduct.price}
                </span>

                <p className="text-sm text-[#666666] leading-relaxed">
                  {quickViewProduct.description}
                </p>

                {/* Technical/Craft specs */}
                <div className="bg-[#E5E5E0]/25 p-4 rounded-xl space-y-2 border border-[#E5E5E0]/30 text-xs text-[#1C1C1C]" id="product-details-bullet-list">
                  <h4 className="font-bold uppercase tracking-wider text-[10px] text-[#666666]">Architectural details</h4>
                  <ul className="space-y-1 pl-4 list-disc text-xs leading-relaxed text-[#555555]">
                    {quickViewProduct.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                </div>

                {/* Option Selector: Sizes (clothes only) */}
                {quickViewProduct.sizes && (
                  <div className="space-y-2" id="size-selector-block">
                    <div className="flex justify-between items-center text-xs uppercase tracking-wider font-bold text-[#666666]">
                      <span>Select Size</span>
                      <button onClick={() => sendSuggestedPrompt("Show me a generic sizing guide or advice for your clothes.")} className="underline font-semibold hover:text-[#1C1C1C] cursor-pointer">Sizing Guide</button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {quickViewProduct.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`min-w-[48px] h-12 text-center rounded-xl font-mono text-xs font-bold border flex items-center justify-center transition-all cursor-pointer ${selectedSize === size ? 'border-[#1C1C1C] bg-[#1C1C1C] text-[#FAF9F6]' : 'border-[#E5E5E0] hover:border-[#1C1C1C] text-[#1C1C1C]'}`}
                          id={`btn-size-${size}`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Option Selector: Color / Finish */}
                {quickViewProduct.colors && (
                  <div className="space-y-2" id="color-selector-block">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#666666] block">Select Finish</span>
                    <div className="flex flex-wrap gap-2">
                      {quickViewProduct.colors.map((color) => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`px-4 h-11 rounded-xl text-xs font-bold border transition-all cursor-pointer ${selectedColor === color ? 'border-[#1C1C1C] bg-[#1C1C1C] text-[#FAF9F6]' : 'border-[#E5E5E0] hover:border-[#1C1C1C] text-[#1C1C1C]'}`}
                          id={`btn-color-${color}`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* AURA STYLIST INSTANT ADVICE SPOTLIGHT */}
                <div className="bg-[#FAF9F6] border border-[#E5E5E0] p-4 rounded-2xl flex items-start gap-3 mt-4" id="stylist-instant-tip">
                  <div className="p-1.5 bg-[#1C1C1C] text-white rounded-lg">
                    <Sparkles className="w-4 h-4 text-[#FFDF7A]" />
                  </div>
                  <div>
                    <h5 className="text-[11px] uppercase tracking-wider font-bold text-[#1C1C1C] flex items-center gap-1.5">
                      <span>AURA Stylist recommendation</span>
                    </h5>
                    <p className="text-[12px] text-[#666666] leading-relaxed mt-1">
                      "{quickViewProduct.stylistTip}"
                    </p>
                    <button 
                      onClick={() => sendSuggestedPrompt(`Suggest outfits or complete decor arrangements matching with the ${quickViewProduct.name}.`)}
                      className="text-[10px] text-[#1C1C1C] font-bold underline uppercase tracking-wider mt-2 hover:opacity-75 block cursor-pointer"
                      id="btn-stylist-extended"
                    >
                      Ask Aura to design a look
                    </button>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-4 flex items-center gap-3">
                <button 
                  onClick={() => addToCart(quickViewProduct, selectedSize, selectedColor)}
                  className="flex-1 bg-[#1C1C1C] text-white hover:bg-[#333333] py-4 rounded-xl text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
                  id="btn-modal-add-cart"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Secure to Shopping Cart</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. MINIMALIST FOOTER */}
      <footer className="bg-[#1C1C1C] text-[#FAF9F6] py-16 px-6 md:px-12 border-t border-[#3A3A35]" id="store-footer">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12" id="footer-grid">
          {/* Brand Pillar */}
          <div className="space-y-4">
            <h2 className="text-xl font-display font-bold tracking-[0.2em] text-white uppercase">AURA METROPOLIS</h2>
            <p className="text-xs text-[#A1A19A] leading-relaxed max-w-xs font-medium">
              Elite virtual stylists and slow fashion houses curating organic garments and architectural home decor.
            </p>
            <div className="pt-2 text-[10px] text-[#A1A19A] uppercase tracking-wider">
              © 2026 AURA METROPOLIS INC. All Rights Reserved.
            </div>
          </div>

          {/* Quick links: Catalog */}
          <div className="space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-white">Curated Collections</h4>
            <ul className="space-y-2 text-xs text-[#A1A19A] font-medium">
              <li><button onClick={() => { setActiveCategory('men'); setIsCheckingOut(false); }} className="hover:text-white transition-colors cursor-pointer">Men's Capsule Wardrobe</button></li>
              <li><button onClick={() => { setActiveCategory('women'); setIsCheckingOut(false); }} className="hover:text-white transition-colors cursor-pointer">Women's Premium Drapes</button></li>
              <li><button onClick={() => { setActiveCategory('decor'); setIsCheckingOut(false); }} className="hover:text-white transition-colors cursor-pointer">Handcrafted Stoneware</button></li>
              <li><button onClick={() => { setActiveCategory('all'); setIsCheckingOut(false); }} className="hover:text-white transition-colors cursor-pointer">All Designer Releases</button></li>
            </ul>
          </div>

          {/* Assistant starters */}
          <div className="space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-white">Concierge Services</h4>
            <ul className="space-y-2 text-xs text-[#A1A19A] font-medium">
              <li><button onClick={() => setIsStylistOpen(true)} className="hover:text-white transition-colors text-left cursor-pointer flex items-center gap-1"><Sparkles className="w-3 h-3 text-yellow-500" /> Ask virtual stylist</button></li>
              <li><button onClick={() => sendSuggestedPrompt("Explain your carbon-neutral worldwide shipping process.")} className="hover:text-white transition-colors text-left cursor-pointer">Global Express Protocol</button></li>
              <li><button onClick={() => sendSuggestedPrompt("What is your returns policy on luxury wardrobe items?")} className="hover:text-white transition-colors text-left cursor-pointer">Satisfactory Assurance</button></li>
              <li><button onClick={() => sendSuggestedPrompt("Who designs your ceramic vases and Scandinavian items?")} className="hover:text-white transition-colors text-left cursor-pointer">Heritage Artisan Studio</button></li>
            </ul>
          </div>

          {/* Newsletter signup */}
          <div className="space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-white">Studio Journal</h4>
            <p className="text-xs text-[#A1A19A] leading-relaxed font-medium">
              Receive notifications for private capsule releases, vintage restocking, and design advice columns.
            </p>
            <div className="relative" id="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter email address..." 
                className="w-full bg-white/5 border-b border-white/20 focus:border-white text-xs py-2 pr-10 outline-none text-white font-medium placeholder-[#666666]"
                id="newsletter-email"
              />
              <button 
                onClick={() => alert("Thank you. You have been placed on our private guest list for premium capsule releases.")}
                className="absolute right-0 top-1 text-[#A1A19A] hover:text-white transition-colors cursor-pointer"
                id="btn-newsletter-submit"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
