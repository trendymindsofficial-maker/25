import React, { useState, useEffect } from 'react';
import {
  Sparkles, Search, MapPin, Phone, ShieldCheck, Check,
  SlidersHorizontal, Download, Tag, Utensils, Coffee, ShoppingBag,
  Dumbbell, Laptop, Shirt, Stethoscope, Bookmark, Flame, Clock,
  Plus, Trash2, Edit3, Save, X, ChevronLeft, ChevronRight, QrCode,
  Lock, Key, LogOut, Database, UserCheck, ShieldAlert, KeyRound, Images, Upload, Image as ImageIcon
} from 'lucide-react';

const PRESET_IMAGES = [
  { label: "Food / Restaurant", url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80" },
  { label: "Gym & Fitness", url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80" },
  { label: "Medical / Pharmacy", url: "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=600&q=80" },
  { label: "Cafe & Coffee", url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80" },
  { label: "Supermarket / Grocery", url: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=600&q=80" },
  { label: "Electronics & Tech", url: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=600&q=80" }
];

const INITIAL_CATEGORIES = [
  { id: 'cat-all', name: 'All Offers', count: 6 },
  { id: 'cat-1', name: 'Health & Hospital', count: 1 },
  { id: 'cat-2', name: 'Food & Restaurants', count: 1 },
  { id: 'cat-3', name: 'Cafes & Bakery', count: 1 },
  { id: 'cat-4', name: 'Super Markets', count: 1 },
  { id: 'cat-5', name: 'Gym & Fitness', count: 1 },
  { id: 'cat-6', name: 'Electronics & Tech', count: 1 }
];

const INITIAL_SLIDER_OFFERS = [
  {
    id: 'slide-1',
    title: "Domino's Pizza Weekend Feast",
    subtitle: "Buy Any Medium Pizza & Get 40% Instant Student Discount",
    badge: "🔥 HOT TRENDING DEAL",
    shop: "Domino's Pizza • Trunk Road, Nellore",
    discount: "FLAT 40% OFF",
    code: "SPC-DOM40",
    expiry: "Ends in 2 Days",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 'slide-2',
    title: "Apollo Healthcare & Medicines",
    subtitle: "Get 25% Instant Savings on Medicines + Free Doctor Consultation",
    badge: "⚕️ HEALTH SPECIAL",
    shop: "Apollo Pharmacy • VRC Centre, Nellore",
    discount: "25% OFF MEDICINES",
    code: "SPC-APOLLO25",
    expiry: "Valid till Dec 2026",
    image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 'slide-3',
    title: "Gold's Gym Fitness Membership Pass",
    subtitle: "Annual Student Gym Membership at Flat 50% Off with Personal Trainer Access",
    badge: "🏋️ FITNESS PRIVILEGE",
    shop: "Gold's Gym • Magunta Layout, Nellore",
    discount: "FLAT 50% OFF",
    code: "SPC-GOLDS50",
    expiry: "Limited 50 Slots",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
  }
];

const INITIAL_BUSINESSES = [
  {
    id: 'biz-1',
    name: "Domino's Pizza",
    category: "Food & Restaurants",
    discount: "FLAT 40% OFF",
    rating: 4.8,
    address: "Trunk Road, Nellore",
    distance: "1.2 km away",
    expiry: "Valid till Dec 2026",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
    description: "Enjoy exclusive discounts on all medium & large pizzas with your SPC card.",
    terms: "Applicable on dine-in and takeaway orders.",
    phone: "+91 8801976424",
    whatsapp: "918801976424"
  },
  {
    id: 'biz-2',
    name: "Gold's Gym Fitness",
    category: "Gym & Fitness",
    discount: "UP TO 50% OFF",
    rating: 4.9,
    address: "Magunta Layout, Nellore",
    distance: "2.5 km away",
    expiry: "Valid till Dec 2026",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
    description: "Flat 50% discount on Annual Student Fitness Memberships.",
    terms: "Valid for enrolled college students.",
    phone: "+91 8801976424",
    whatsapp: "918801976424"
  },
  {
    id: 'biz-3',
    name: "Apollo Pharmacy",
    category: "Health & Hospital",
    discount: "FLAT 25% OFF",
    rating: 4.7,
    address: "VRC Centre, Nellore",
    distance: "0.8 km away",
    expiry: "Valid till Dec 2026",
    image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=600&q=80",
    description: "Flat 25% discount on all prescription medicines and health supplements.",
    terms: "Valid on presenting physical or digital SPC pass.",
    phone: "+91 8801976424",
    whatsapp: "918801976424"
  },
  {
    id: 'biz-4',
    name: "CCD - Cafe Coffee Day",
    category: "Cafes & Bakery",
    discount: "BUY 1 GET 1 FREE",
    rating: 4.6,
    address: "Subhash Nagar, Nellore",
    distance: "1.5 km away",
    expiry: "Valid till Dec 2026",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80",
    description: "Buy any cold coffee or hot beverage and get second beverage free.",
    terms: "Valid on weekdays Monday to Friday.",
    phone: "+91 8801976424",
    whatsapp: "918801976424"
  },
  {
    id: 'biz-5',
    name: "More Supermarket",
    category: "Super Markets",
    discount: "EXTRA 15% OFF",
    rating: 4.5,
    address: "Dargamitta, Nellore",
    distance: "1.9 km away",
    expiry: "Valid till Dec 2026",
    image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=600&q=80",
    description: "Extra 15% instant cashback on grocery purchases above Rs. 999.",
    terms: "Show digital SPC card at payment counter.",
    phone: "+91 8801976424",
    whatsapp: "918801976424"
  },
  {
    id: 'biz-6',
    name: "Reliance Digital Tech",
    category: "Electronics & Tech",
    discount: "UP TO Rs. 3000 OFF",
    rating: 4.8,
    address: "GNT Road, Nellore",
    distance: "2.1 km away",
    expiry: "Valid till Dec 2026",
    image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=600&q=80",
    description: "Special student discount on laptops, tablets, and mobile accessories.",
    terms: "Valid on verified student ID or SPC card.",
    phone: "+91 8801976424",
    whatsapp: "918801976424"
  }
];

function DigitalCard() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      onClick={() => setIsFlipped(!isFlipped)}
      className="cursor-pointer perspective-1000 w-full max-w-sm h-56 group"
    >
      <div
        className={`relative w-full h-full rounded-2xl transition-all duration-700 transform-style-3d shadow-2xl border border-amber-400/40 p-5 bg-gradient-to-br from-zinc-900 via-black to-zinc-950 flex flex-col justify-between ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        <div className="flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-2xl font-black text-amber-400 tracking-wider">SPC</span>
              <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">
                One Card for More Savings...
              </p>
            </div>
            <span className="bg-amber-400/20 text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-400/30 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-amber-400" /> VERIFIED CARD
            </span>
          </div>

          <div className="space-y-1">
            <h3 className="text-sm font-bold text-white tracking-wide">RAHUL SHARMA</h3>
            <p className="text-[11px] text-amber-400 font-mono">SPC-2026-88019</p>
            <p className="text-[10px] text-zinc-400">Vikrama Simhapuri University</p>
          </div>

          <div className="flex justify-between items-end border-t border-zinc-800 pt-2">
            <div>
              <p className="text-[8px] text-zinc-500 uppercase font-semibold">VALID THRU</p>
              <p className="text-[10px] font-bold text-zinc-300">DEC 2026</p>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-amber-400 font-bold">
              <QrCode className="w-4 h-4" /> Tap to Flip
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OffersSlider({ offers, onSelectOffer }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (offers.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % offers.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [offers.length]);

  if (offers.length === 0) return null;

  return (
    <div className="relative rounded-3xl overflow-hidden border border-amber-500/30 shadow-2xl bg-zinc-950 group">
      <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden">
        <img
          src={offers[currentSlide % offers.length].image}
          alt={offers[currentSlide % offers.length].title}
          className="w-full h-full object-cover transition-all duration-700 transform scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-transparent to-transparent" />

        <div className="absolute bottom-6 left-4 right-4 sm:left-8 sm:right-8 space-y-3">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1">
            <Tag className="w-3.5 h-3.5" /> {offers[currentSlide % offers.length].shop}
          </span>
          <h2 className="text-xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            {offers[currentSlide % offers.length].title}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 max-w-xl line-clamp-2">
            {offers[currentSlide % offers.length].subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="bg-gradient-to-r from-amber-400 to-amber-500 text-black font-black text-xs sm:text-sm px-4 py-2 rounded-xl shadow-lg">
              {offers[currentSlide % offers.length].discount}
            </span>
            <button
              onClick={() => onSelectOffer(offers[currentSlide % offers.length])}
              className="bg-zinc-900 hover:bg-amber-400 hover:text-black text-white border border-zinc-700 font-bold text-xs px-4 py-2 rounded-xl transition flex items-center gap-1.5"
            >
              <span>Redeem Coupon</span>
              <Tag className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + offers.length) % offers.length)}
        className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-amber-400 border border-amber-400/30 backdrop-blur-md hover:bg-amber-400 hover:text-black transition"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % offers.length)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-amber-400 border border-amber-400/30 backdrop-blur-md hover:bg-amber-400 hover:text-black transition"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {offers.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2 rounded-full transition-all ${
              currentSlide === idx ? 'w-8 bg-amber-400' : 'w-2 bg-zinc-700'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showAdminLoginModal, setShowAdminLoginModal] = useState(false);
  const [adminUsername] = useState('spcadmin');
  const [adminPassword, setAdminPassword] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('spc_admin_pass') || 'spc@2026';
    }
    return 'spc@2026';
  });
  const [adminUsernameInput, setAdminUsernameInput] = useState('');
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const [categories, setCategories] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('spc_categories');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return INITIAL_CATEGORIES;
  });

  const [newCategoryName, setNewCategoryName] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('spc_categories', JSON.stringify(categories));
    }
  }, [categories]);

  const [showChangePassModal, setShowChangePassModal] = useState(false);
  const [currentPassInput, setCurrentPassInput] = useState('');
  const [newPassInput, setNewPassInput] = useState('');
  const [confirmPassInput, setConfirmPassInput] = useState('');
  const [passError, setPassError] = useState('');

  const [selectedCategory, setSelectedCategory] = useState('cat-all');
  const [searchQuery, setSearchQuery] = useState('');

  const [businesses, setBusinesses] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('spc_businesses');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return INITIAL_BUSINESSES;
  });

  const [sliderOffers, setSliderOffers] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('spc_slider_offers');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return INITIAL_SLIDER_OFFERS;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('spc_businesses', JSON.stringify(businesses));
    }
  }, [businesses]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('spc_slider_offers', JSON.stringify(sliderOffers));
    }
  }, [sliderOffers]);

  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [selectedSliderOffer, setSelectedSliderOffer] = useState(null);
  const [savedOfferIds, setSavedOfferIds] = useState(['biz-1']);
  const [notificationMsg, setNotificationMsg] = useState(null);

  const [newBizName, setNewBizName] = useState('');
  const [newBizCategory, setNewBizCategory] = useState('Food & Restaurants');
  const [newBizDiscount, setNewBizDiscount] = useState('FLAT 30% OFF');
  const [newBizAddress, setNewBizAddress] = useState('Trunk Road, Nellore');
  const [newBizPhone, setNewBizPhone] = useState('+91 8801976424');
  const [newBizExpiry, setNewBizExpiry] = useState('Valid till Dec 2026');
  const [newBizImage, setNewBizImage] = useState('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80');
  const [newBizDesc, setNewBizDesc] = useState('');

  const [newSlideTitle, setNewSlideTitle] = useState('');
  const [newSlideSubtitle, setNewSlideSubtitle] = useState('');
  const [newSlideBadge, setNewSlideBadge] = useState('🔥 HOT TRENDING DEAL');
  const [newSlideShop, setNewSlideShop] = useState('');
  const [newSlideDiscount, setNewSlideDiscount] = useState('FLAT 40% OFF');
  const [newSlideExpiry, setNewSlideExpiry] = useState('Valid for 3 Days');
  const [newSlideImage, setNewSlideImage] = useState('https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80');

  const handleImageFileUpload = (e, isSlider = false) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          if (isSlider) {
            setNewSlideImage(reader.result);
          } else {
            setNewBizImage(reader.result);
          }
          showToast("Image uploaded successfully!");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const showToast = (msg) => {
    setNotificationMsg(msg);
    setTimeout(() => setNotificationMsg(null), 3500);
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminUsernameInput === adminUsername && adminPasswordInput === adminPassword) {
      setIsAdminLoggedIn(true);
      setShowAdminLoginModal(false);
      setAdminUsernameInput('');
      setAdminPasswordInput('');
      setLoginError('');
      showToast("Logged in as Admin successfully!");
    } else {
      setLoginError(`Invalid Username or Password!`);
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (currentPassInput !== adminPassword) {
      setPassError("Current password does not match!");
      return;
    }
    if (newPassInput.length < 4) {
      setPassError("New password must be at least 4 characters!");
      return;
    }
    if (newPassInput !== confirmPassInput) {
      setPassError("New password and confirm password do not match!");
      return;
    }
    setAdminPassword(newPassInput);
    if (typeof window !== 'undefined') {
      localStorage.setItem('spc_admin_pass', newPassInput);
    }
    setCurrentPassInput('');
    setNewPassInput('');
    setConfirmPassInput('');
    setPassError('');
    setShowChangePassModal(false);
    showToast("Admin password updated successfully!");
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    showToast("Logged out of Admin Panel.");
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) {
      showToast("Please enter a category name!");
      return;
    }
    if (categories.some(c => c.name.toLowerCase() === newCategoryName.trim().toLowerCase())) {
      showToast("Category already exists!");
      return;
    }
    const newCat = {
      id: `cat-${Date.now()}`,
      name: newCategoryName.trim(),
      count: 0
    };
    setCategories([...categories, newCat]);
    setNewCategoryName('');
    showToast(`Category "${newCat.name}" added successfully!`);
  };

  const handleDeleteCategory = (id) => {
    if (id === 'cat-all') {
      showToast("Cannot delete 'All Offers' category!");
      return;
    }
    setCategories(categories.filter(c => c.id !== id));
    showToast("Category deleted!");
  };

  const handleAddSliderOffer = (e) => {
    e.preventDefault();
    if (!newSlideTitle || !newSlideShop) {
      showToast("Please fill in Offer Title and Shop Name!");
      return;
    }

    const newSlide = {
      id: `slide-${Date.now()}`,
      title: newSlideTitle,
      subtitle: newSlideSubtitle || "Exclusive Student Privilege Pass Offer",
      badge: newSlideBadge || "🔥 EXCLUSIVE DEAL",
      shop: newSlideShop,
      discount: newSlideDiscount,
      code: `SPC-${Math.floor(1000 + Math.random() * 9000)}`,
      expiry: newSlideExpiry,
      image: newSlideImage || "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80"
    };

    setSliderOffers([newSlide, ...sliderOffers]);
    setNewSlideTitle('');
    setNewSlideSubtitle('');
    setNewSlideShop('');
    showToast(`Added "${newSlide.title}" to Hero Slider! Saved permanently.`);
  };

  const handleDeleteSliderOffer = (id) => {
    if (sliderOffers.length <= 1) {
      showToast("Hero slider must have at least 1 active slide!");
      return;
    }
    setSliderOffers(sliderOffers.filter((s) => s.id !== id));
    showToast("Slider offer removed!");
  };

  const handleAddBusiness = (e) => {
    e.preventDefault();
    if (!newBizName || !newBizDesc) {
      showToast("Please fill in Store Name and Description");
      return;
    }

    const newOffer = {
      id: `biz-${Date.now()}`,
      name: newBizName,
      category: newBizCategory,
      discount: newBizDiscount,
      rating: 4.8,
      address: newBizAddress,
      distance: "1.0 km away",
      expiry: newBizExpiry || "Valid till Dec 2026",
      image: newBizImage || "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80",
      description: newBizDesc,
      terms: "Valid on presenting SPC pass at counter.",
      phone: newBizPhone || "+91 8801976424",
      whatsapp: (newBizPhone || "918801976424").replace(/\D/g, '')
    };

    setBusinesses([newOffer, ...businesses]);
    setNewBizName('');
    setNewBizDesc('');
    setNewBizPhone('+91 8801976424');
    setNewBizExpiry('Valid till Dec 2026');
    showToast(`Successfully published "${newOffer.name}"! Saved permanently.`);
  };

  const handleDeleteBusiness = (id) => {
    setBusinesses(businesses.filter((b) => b.id !== id));
    showToast("Offer removed successfully!");
  };

  const toggleSaveOffer = (id) => {
    if (savedOfferIds.includes(id)) {
      setSavedOfferIds(savedOfferIds.filter(item => item !== id));
      showToast("Offer removed from saved list.");
    } else {
      setSavedOfferIds([...savedOfferIds, id]);
      showToast("Offer saved to your profile!");
    }
  };

  const filteredBusinesses = businesses.filter((biz) => {
    const activeCatName = categories.find((c) => c.id === selectedCategory)?.name;
    const matchesCategory =
      selectedCategory === 'cat-all' || biz.category.toLowerCase() === activeCatName?.toLowerCase();
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      biz.name.toLowerCase().includes(query) ||
      biz.category.toLowerCase().includes(query) ||
      biz.discount.toLowerCase().includes(query) ||
      biz.address.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#080808] text-white font-sans antialiased flex flex-col">
      {notificationMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-amber-400 text-black px-5 py-3 rounded-2xl font-black text-xs shadow-2xl flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{notificationMsg}</span>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl sm:text-3xl font-black text-amber-400">STUDENT PRIVILEGE CARD</span>
        </div>

        <nav className="flex items-center gap-3 text-xs">
          <a
            href="tel:+918801976424"
            className="px-3.5 py-2 rounded-xl border border-zinc-800 text-zinc-300 font-bold hover:border-amber-400 flex items-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>+91 8801976424</span>
          </a>

          {isAdminLoggedIn ? (
            <button
              onClick={handleAdminLogout}
              className="px-3.5 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 font-bold hover:bg-red-500/20 flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout Admin</span>
            </button>
          ) : (
            <button
              onClick={() => setShowAdminLoginModal(true)}
              className="px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-amber-400 font-bold hover:border-amber-400 transition flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Admin Panel</span>
            </button>
          )}
        </nav>
      </header>

      {showAdminLoginModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl max-w-sm w-full p-6 space-y-4 relative shadow-2xl">
            <button
              onClick={() => {
                setShowAdminLoginModal(false);
                setLoginError('');
              }}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="p-2 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400 inline-block">
                <Lock className="w-5 h-5" />
              </span>
              <h2 className="text-lg font-bold text-white">Admin Security Portal</h2>
              <p className="text-xs text-zinc-400">Enter authorized admin credentials to manage partner offers & slider banners.</p>
            </div>

            {loginError && (
              <div className="bg-red-500/10 border border-red-500/30 p-3 rounded-xl text-xs text-red-400 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-zinc-400">Username</label>
                <input
                  type="text"
                  placeholder="Username"
                  value={adminUsernameInput}
                  onChange={(e) => setAdminUsernameInput(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-zinc-400">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={adminPasswordInput}
                  onChange={(e) => setAdminPasswordInput(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-black text-xs rounded-xl transition flex items-center justify-center gap-2"
              >
                <Key className="w-4 h-4" /> Unlock Admin Dashboard
              </button>
            </form>
          </div>
        </div>
      )}

      {showChangePassModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl max-w-sm w-full p-6 space-y-4 relative shadow-2xl">
            <button
              onClick={() => {
                setShowChangePassModal(false);
                setPassError('');
              }}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="p-2 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400 inline-block">
                <KeyRound className="w-5 h-5" />
              </span>
              <h2 className="text-lg font-bold text-white">Change Admin Password</h2>
              <p className="text-xs text-zinc-400">Update your security credentials for the admin management portal.</p>
            </div>

            {passError && (
              <div className="bg-red-500/10 border border-red-500/30 p-3 rounded-xl text-xs text-red-400 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{passError}</span>
              </div>
            )}

            <form onSubmit={handleChangePassword} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-zinc-400">Current Password</label>
                <input
                  type="password"
                  placeholder="Enter current password"
                  value={currentPassInput}
                  onChange={(e) => setCurrentPassInput(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-zinc-400">New Password</label>
                <input
                  type="password"
                  placeholder="Min 4 characters"
                  value={newPassInput}
                  onChange={(e) => setNewPassInput(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-zinc-400">Confirm New Password</label>
                <input
                  type="password"
                  placeholder="Re-enter new password"
                  value={confirmPassInput}
                  onChange={(e) => setConfirmPassInput(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-black text-xs rounded-xl transition flex items-center justify-center gap-2 shadow-lg"
              >
                <Save className="w-4 h-4" /> Save New Password
              </button>
            </form>
          </div>
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {isAdminLoggedIn ? (
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-8 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-6">
              <div>
                <span className="px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 w-max mb-2">
                  <ShieldCheck className="w-3.5 h-3.5" /> Authenticated Admin
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-white">Offer & Banner Control Panel</h1>
                <p className="text-xs text-zinc-400 mt-1">Add new discounts, manage categories, hero slider offers, edit store details, or change admin credentials.</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setShowChangePassModal(true)}
                  className="px-4 py-2.5 rounded-2xl bg-amber-400/10 border border-amber-400/30 text-amber-400 hover:bg-amber-400 hover:text-black font-bold text-xs transition flex items-center gap-2"
                >
                  <KeyRound className="w-4 h-4" /> Change Admin Password
                </button>

                <div className="flex items-center gap-3 text-xs bg-zinc-900 border border-zinc-800 px-4 py-2.5 rounded-2xl">
                  <Database className="w-4 h-4 text-amber-400" />
                  <span>Live Stores: <strong className="text-white">{businesses.length}</strong></span>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4" /> Manage Offer Categories ({categories.length})
                </h2>
              </div>

              <form onSubmit={handleAddCategory} className="flex flex-wrap sm:flex-nowrap gap-3">
                <input
                  type="text"
                  placeholder="New Category Name (e.g. Gaming & Arcades)"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-black text-xs rounded-xl transition flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-4 h-4" /> Add Category
                </button>
              </form>

              <div className="flex flex-wrap gap-2 pt-2">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 px-3.5 py-2 rounded-xl text-xs text-zinc-300"
                  >
                    <span className="font-semibold">{cat.name}</span>
                    {cat.id !== 'cat-all' && (
                      <button
                        onClick={() => handleDeleteCategory(cat.id)}
                        className="text-red-400 hover:text-red-300 font-bold ml-1 p-0.5 rounded hover:bg-red-500/20 transition"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <Images className="w-4 h-4" /> Manage Trending Hero Slider Banners ({sliderOffers.length})
                </h2>
              </div>

              <form onSubmit={handleAddSliderOffer} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-400">Offer Title</label>
                  <input
                    type="text"
                    placeholder="e.g. KFC Weekend Feast"
                    value={newSlideTitle}
                    onChange={(e) => setNewSlideTitle(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-400">Shop / Brand Name</label>
                  <input
                    type="text"
                    placeholder="e.g. KFC • Trunk Road, Nellore"
                    value={newSlideShop}
                    onChange={(e) => setNewSlideShop(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-400">Discount Highlight</label>
                  <input
                    type="text"
                    placeholder="e.g. FLAT 40% OFF"
                    value={newSlideDiscount}
                    onChange={(e) => setNewSlideDiscount(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2 lg:col-span-3">
                  <label className="text-[11px] font-bold text-zinc-400">Banner Image Option</label>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="cursor-pointer bg-zinc-800 hover:bg-zinc-700 text-amber-400 px-4 py-2.5 rounded-xl text-xs font-bold border border-zinc-700 flex items-center gap-2">
                      <Upload className="w-4 h-4" /> Upload Image File
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageFileUpload(e, true)}
                        className="hidden"
                      />
                    </label>
                    <input
                      type="text"
                      placeholder="Or enter Image URL"
                      value={newSlideImage}
                      onChange={(e) => setNewSlideImage(e.target.value)}
                      className="flex-1 min-w-[200px] bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="space-y-1 sm:col-span-2 lg:col-span-3">
                  <label className="text-[11px] font-bold text-zinc-400">Offer Subtitle / Details</label>
                  <input
                    type="text"
                    placeholder="e.g. Get 40% instant student discount on all chicken buckets"
                    value={newSlideSubtitle}
                    onChange={(e) => setNewSlideSubtitle(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  className="sm:col-span-2 lg:col-span-3 py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-black text-xs rounded-xl transition flex items-center justify-center gap-2 shadow-lg"
                >
                  <Plus className="w-4 h-4" /> Add Banner to Hero Slider
                </button>
              </form>

              <div className="space-y-2 pt-3 border-t border-zinc-800">
                <p className="text-xs font-bold text-zinc-400">Active Hero Slider Banners ({sliderOffers.length}):</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sliderOffers.map((slide) => (
                    <div
                      key={slide.id}
                      className="bg-zinc-950 border border-zinc-800 p-3 rounded-xl flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <img src={slide.image} alt={slide.title} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                        <div className="truncate">
                          <p className="font-bold text-white truncate">{slide.title}</p>
                          <p className="text-amber-400 text-[11px] font-bold">{slide.discount}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteSliderOffer(slide.id)}
                        className="p-2 bg-red-500/10 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/20 transition shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 space-y-4">
              <h2 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                <Plus className="w-4 h-4" /> Add New Partner Store Offer
              </h2>

              <form onSubmit={handleAddBusiness} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-400">Store / Business Name</label>
                  <input
                    type="text"
                    placeholder="e.g. KFC Nellore"
                    value={newBizName}
                    onChange={(e) => setNewBizName(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-400">Category</label>
                  <select
                    value={newBizCategory}
                    onChange={(e) => setNewBizCategory(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    {categories.filter(c => c.id !== 'cat-all').map((cat) => (
                      <option key={cat.id} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-400">Discount Offer Text</label>
                  <input
                    type="text"
                    placeholder="e.g. FLAT 35% OFF"
                    value={newBizDiscount}
                    onChange={(e) => setNewBizDiscount(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-400">Location / Address</label>
                  <input
                    type="text"
                    placeholder="e.g. Trunk Road, Nellore"
                    value={newBizAddress}
                    onChange={(e) => setNewBizAddress(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-400">Store Contact Number</label>
                  <input
                    type="text"
                    placeholder="e.g. +91 9876543210"
                    value={newBizPhone}
                    onChange={(e) => setNewBizPhone(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-400">Offer Validity / Valid Till</label>
                  <input
                    type="text"
                    placeholder="e.g. Valid till Dec 2026"
                    value={newBizExpiry}
                    onChange={(e) => setNewBizExpiry(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2 lg:col-span-3">
                  <label className="text-[11px] font-bold text-zinc-400">Store Image Source</label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer bg-zinc-800 hover:bg-zinc-700 text-amber-400 px-3.5 py-2 rounded-xl text-xs font-bold border border-zinc-700 flex items-center gap-1.5 shrink-0">
                      <Upload className="w-3.5 h-3.5" /> Upload File
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageFileUpload(e, false)}
                        className="hidden"
                      />
                    </label>
                    <input
                      type="text"
                      placeholder="Or Paste Image URL"
                      value={newBizImage}
                      onChange={(e) => setNewBizImage(e.target.value)}
                      className="flex-1 min-w-[180px] bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
                    <span className="text-[10px] text-zinc-500 font-bold">Presets:</span>
                    {PRESET_IMAGES.map((p, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setNewBizImage(p.url)}
                        className="text-[10px] bg-zinc-950 border border-zinc-800 hover:border-amber-400 hover:text-amber-400 px-2 py-1 rounded-lg text-zinc-400 transition"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1 sm:col-span-2 lg:col-span-3">
                  <label className="text-[11px] font-bold text-zinc-400">Offer Description & Terms</label>
                  <textarea
                    rows={2}
                    placeholder="Describe student benefits and conditions..."
                    value={newBizDesc}
                    onChange={(e) => setNewBizDesc(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  className="sm:col-span-2 lg:col-span-3 py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-black text-xs rounded-xl transition flex items-center justify-center gap-2 shadow-lg"
                >
                  <Plus className="w-4 h-4" /> Save & Publish Offer to Live Site
                </button>
              </form>
            </div>

            <div className="space-y-4">
              <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">Active Partner Offers Control List</h2>

              <div className="space-y-3">
                {businesses.map((biz) => (
                  <div
                    key={biz.id}
                    className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <img src={biz.image} alt={biz.name} className="w-12 h-12 rounded-xl object-cover" />
                      <div>
                        <h3 className="font-bold text-white text-sm">{biz.name}</h3>
                        <p className="text-xs text-amber-400 font-bold">{biz.discount} • {biz.category}</p>
                        <p className="text-[10px] text-zinc-500">{biz.address}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleDeleteBusiness(biz.id)}
                        className="px-3 py-1.5 rounded-xl bg-red-500/10 text-red-400 border border-red-500/30 text-xs font-bold hover:bg-red-500/20 transition flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-gradient-to-b from-zinc-900 to-zinc-950 border border-zinc-800 rounded-3xl p-6 sm:p-10">
              <div className="lg:col-span-7 space-y-4">
                <span className="px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase">
                  Student Privilege Card
                </span>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                  One Card. <br />
                  <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                    Unlimited Savings.
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-xl">
                  Get instant exclusive discounts on restaurants, medical shops, clothing, electronics, and partner stores in Nellore.
                </p>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <DigitalCard />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-400 fill-amber-400/20" /> Exclusive Offers Slider
                </h2>
                <span className="text-xs text-zinc-500 font-medium hidden sm:inline">
                  Auto-advances every 4 seconds
                </span>
              </div>
              <OffersSlider
                offers={sliderOffers}
                onSelectOffer={(slide) => setSelectedSliderOffer(slide)}
              />
            </div>

            <div className="relative">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                placeholder="Search stores, categories, discounts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl pl-12 pr-4 py-3.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">
                  Browse Categories
                </h2>
                <span className="text-xs text-amber-400 font-bold">
                  {filteredBusinesses.length} Offers Available
                </span>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition border flex items-center gap-2 ${
                      selectedCategory === cat.id
                        ? 'bg-amber-400 text-black border-amber-400 shadow-lg shadow-amber-400/20 scale-105'
                        : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-white'
                    }`}
                  >
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBusinesses.map((biz) => (
                <div
                  key={biz.id}
                  className="bg-zinc-950 border border-zinc-800 hover:border-amber-500/50 rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col group relative"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={biz.image}
                      alt={biz.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />

                    <span className="absolute top-3 left-3 bg-amber-400 text-black font-black text-xs px-3 py-1 rounded-full shadow-lg">
                      {biz.discount}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveOffer(biz.id);
                      }}
                      className="absolute top-3 right-3 p-2 rounded-full bg-black/70 backdrop-blur-md text-amber-400 hover:scale-110 transition border border-amber-400/30"
                    >
                      <Bookmark className={savedOfferIds.includes(biz.id) ? "w-4 h-4 fill-amber-400" : "w-4 h-4"} />
                    </button>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-2.5 py-1 rounded-md border border-amber-400/20">
                          {biz.category}
                        </span>
                        <span className="text-xs font-bold text-zinc-400 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-zinc-500" /> {biz.distance}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition">
                        {biz.name}
                      </h3>
                      <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                        {biz.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        <span>{biz.expiry}</span>
                      </div>

                      <button
                        onClick={() => setSelectedBusiness(biz)}
                        className="bg-amber-400/10 hover:bg-amber-400 text-amber-400 hover:text-black font-bold text-xs px-3.5 py-2 rounded-xl transition border border-amber-400/30 flex items-center gap-1"
                      >
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      {selectedBusiness && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl max-w-lg w-full overflow-hidden relative shadow-2xl space-y-4 p-6">
            <button
              onClick={() => setSelectedBusiness(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-zinc-400 hover:text-white backdrop-blur-md"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={selectedBusiness.image}
              alt={selectedBusiness.name}
              className="w-full h-48 object-cover rounded-2xl"
            />

            <div className="space-y-2">
              <span className="bg-amber-400/10 text-amber-400 border border-amber-400/30 text-xs font-bold px-2.5 py-1 rounded-md">
                {selectedBusiness.category}
              </span>
              <h2 className="text-2xl font-black text-white">{selectedBusiness.name}</h2>
              <p className="text-amber-400 font-bold text-base">{selectedBusiness.discount}</p>
              <p className="text-xs text-zinc-400 leading-relaxed">{selectedBusiness.description}</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 space-y-1 text-xs text-zinc-300">
              <p className="font-bold text-zinc-400 uppercase text-[10px]">Terms & Conditions:</p>
              <p>{selectedBusiness.terms}</p>
            </div>

            <div className="flex items-center justify-between text-xs text-zinc-400 border-t border-zinc-800 pt-3">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-400" /> {selectedBusiness.address}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-400" /> {selectedBusiness.expiry}
              </span>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href={`tel:${selectedBusiness.phone}`}
                className="flex-1 py-3 bg-zinc-900 hover:bg-zinc-800 text-amber-400 font-bold text-xs rounded-xl text-center border border-zinc-800 flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> Call Store
              </a>
              <a
                href={`https://wa.me/${selectedBusiness.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-black text-xs rounded-xl text-center flex items-center justify-center gap-2"
              >
                Claim Discount on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {selectedSliderOffer && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl max-w-md w-full p-6 space-y-4 relative shadow-2xl">
            <button
              onClick={() => setSelectedSliderOffer(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="bg-amber-400/20 text-amber-400 text-xs font-bold px-2.5 py-1 rounded-full border border-amber-400/30">
                {selectedSliderOffer.badge}
              </span>
              <h2 className="text-xl font-bold text-white pt-2">{selectedSliderOffer.title}</h2>
              <p className="text-xs text-amber-400 font-bold">{selectedSliderOffer.shop}</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-center space-y-2">
              <p className="text-[10px] text-zinc-400 uppercase font-bold">Use Promo Code / Pass Code</p>
              <div className="text-xl font-black font-mono text-amber-400 tracking-wider bg-black/60 py-2.5 rounded-xl border border-amber-400/30">
                {selectedSliderOffer.code}
              </div>
              <p className="text-[11px] text-zinc-400">{selectedSliderOffer.subtitle}</p>
            </div>

            <div className="text-center text-xs text-zinc-500">
              Show this code along with your SPC pass at the counter to redeem.
            </div>

            <button
              onClick={() => {
                showToast(`Coupon code ${selectedSliderOffer.code} copied!`);
                setSelectedSliderOffer(null);
              }}
              className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-black text-xs rounded-xl transition"
            >
              Copy Code & Close
            </button>
          </div>
        </div>
      )}

      <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-500">
        <p>© 2026 Student Privilege Card (SPC). Designed for verified students in Nellore.</p>
      </footer>
    </div>
  );
}
