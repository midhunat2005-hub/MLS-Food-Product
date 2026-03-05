import { useState } from 'react';
import { Search, SlidersHorizontal, ChevronDown, Leaf, ShieldCheck, Star, Truck, Heart, Dumbbell, Baby, Droplets, Scale, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products, categories, subCategories } from '@/data/products';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const categoryMeta: Record<string, { icon: React.ReactNode; image: string; color: string }> = {
  "All": {
    icon: <Sparkles className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=200&fit=crop",
    color: "from-violet-500 to-purple-600",
  },
  "Health Mix": {
    icon: <Leaf className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=300&h=200&fit=crop",
    color: "from-green-500 to-emerald-600",
  },
  "Immunity": {
    icon: <ShieldCheck className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=300&h=200&fit=crop",
    color: "from-amber-500 to-orange-600",
  },
  "Protein": {
    icon: <Dumbbell className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=300&h=200&fit=crop",
    color: "from-red-500 to-rose-600",
  },
  "Kids": {
    icon: <Baby className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=300&h=200&fit=crop",
    color: "from-pink-500 to-fuchsia-600",
  },
  "Diabetic Care": {
    icon: <Heart className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop",
    color: "from-teal-500 to-cyan-600",
  },
  "Weight Management": {
    icon: <Scale className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=300&h=200&fit=crop",
    color: "from-lime-500 to-green-600",
  },
  "Body Care": {
    icon: <Droplets className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=300&h=200&fit=crop",
    color: "from-blue-500 to-indigo-600",
  },
};

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSubCategory = !selectedSubCategory || product.subCategory === selectedSubCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSubCategory && matchesSearch;
  });

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setSelectedSubCategory(null);
  };

  const handleSubCategoryClick = (subCategory: string) => {
    setSelectedSubCategory(subCategory);
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Page Header - Enhanced Visual Banner */}
        <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 py-16 md:py-24">
          {/* Background Pattern & Image */}
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=1400&h=600&fit=crop"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50" />

          <div className="container-custom px-4 relative z-10">
            <div className="text-center mb-10">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white/90 text-sm font-medium mb-4"
              >
                <Leaf className="w-4 h-4 text-green-300" />
                100% Natural & Handcrafted
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg"
              >
                Our Products
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-white/80 max-w-2xl mx-auto"
              >
                Explore our complete range of natural health products, crafted with love and the finest ingredients.
              </motion.p>
            </div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap justify-center gap-6 md:gap-10 mb-10"
            >
              {[
                { icon: <Leaf className="w-5 h-5" />, label: "Natural Ingredients", value: "100%" },
                { icon: <Star className="w-5 h-5" />, label: "Avg. Rating", value: "4.7★" },
                { icon: <Truck className="w-5 h-5" />, label: "Free Shipping", value: "₹500+" },
                { icon: <ShieldCheck className="w-5 h-5" />, label: "Quality Tested", value: "Lab Certified" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-3 text-white/90">
                  <div className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center text-green-300">
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-white/60">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Category Visual Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3"
            >
              {categories.map((category, index) => {
                const meta = categoryMeta[category] || categoryMeta["All"];
                const isActive = selectedCategory === category;
                const count = category === "All" ? products.length : products.filter(p => p.category === category).length;

                return (
                  <motion.button
                    key={category}
                    onClick={() => handleCategoryClick(category)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                    className={`relative group rounded-xl overflow-hidden transition-all duration-300 ${
                      isActive ? 'ring-2 ring-white shadow-lg shadow-white/20' : 'ring-1 ring-white/20 hover:ring-white/50'
                    }`}
                  >
                    <div className="aspect-[4/3] relative">
                      <img src={meta.image} alt={category} className="w-full h-full object-cover" />
                      <div className={`absolute inset-0 bg-gradient-to-t ${meta.color} ${isActive ? 'opacity-80' : 'opacity-60 group-hover:opacity-75'} transition-opacity`} />
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-2">
                        <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-1">
                          {meta.icon}
                        </div>
                        <span className="text-xs font-semibold leading-tight text-center">{category}</span>
                        <span className="text-[10px] text-white/70 mt-0.5">{count} items</span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Filters & Products */}
        <section className="section-padding">
          <div className="container-custom px-4">
            {/* Search & Filter Bar */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 rounded-full bg-card border-border"
                />
              </div>
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="h-12 rounded-full gap-2 md:hidden"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>
            </div>

            {/* Category Filters - Sub-categories for Body Care */}
            {selectedCategory !== 'All' && subCategories[selectedCategory] && (
              <div className={`flex flex-wrap gap-3 mb-8`}>
                <button
                  onClick={() => setSelectedSubCategory(null)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    !selectedSubCategory
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card text-foreground hover:bg-secondary border border-border'
                  }`}
                >
                  All {selectedCategory}
                </button>
                {subCategories[selectedCategory].map((subCat) => (
                  <button
                    key={subCat}
                    onClick={() => handleSubCategoryClick(subCat)}
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedSubCategory === subCat
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-card text-foreground hover:bg-secondary border border-border'
                    }`}
                  >
                    {subCat}
                  </button>
                ))}
              </div>
            )}

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="opacity-0 animate-fade-in"
                    style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'forwards' }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-xl text-muted-foreground">No products found matching your criteria.</p>
                <Button
                  variant="outline"
                  onClick={() => { 
                    setSelectedCategory('All'); 
                    setSelectedSubCategory(null);
                    setSearchQuery(''); 
                  }}
                  className="mt-4 rounded-full"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Shop;
