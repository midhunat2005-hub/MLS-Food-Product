import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Play, Star, Leaf, Shield, Award } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import heroProduct from '@/assets/hero-product.jpg';
import product1 from '@/assets/product-1.jpg';
import product2 from '@/assets/product-2.jpg';
import product3 from '@/assets/product-3.jpg';
import product4 from '@/assets/product-4.jpg';

// Default promotional slides data
const defaultSlides = [
  {
    id: 1,
    image: heroProduct,
    title: 'Premium Health Mixes',
    subtitle: 'Up to 30% OFF',
    description: 'Start your wellness journey with our bestselling products',
    bgGradient: 'from-violet-600 via-purple-600 to-indigo-700',
    accentColor: 'bg-yellow-400',
  },
  {
    id: 2,
    image: product1,
    title: 'New Arrivals',
    subtitle: 'Fresh & Natural',
    description: 'Discover our latest range of organic health products',
    bgGradient: 'from-emerald-600 via-teal-600 to-cyan-700',
    accentColor: 'bg-lime-400',
  },
  {
    id: 3,
    image: product2,
    title: 'Buy 2 Get 1 Free',
    subtitle: 'Limited Time Offer',
    description: 'Stock up on your favorite health mixes today',
    bgGradient: 'from-rose-600 via-pink-600 to-fuchsia-700',
    accentColor: 'bg-orange-400',
  },
  {
    id: 4,
    image: product3,
    title: 'Family Pack Special',
    subtitle: 'Save More',
    description: 'Nutrition for the whole family at unbeatable prices',
    bgGradient: 'from-amber-600 via-orange-600 to-red-700',
    accentColor: 'bg-yellow-300',
  },
  {
    id: 5,
    image: product4,
    title: 'Free Shipping',
    subtitle: 'Orders Above ₹500',
    description: 'Get your healthy essentials delivered to your doorstep',
    bgGradient: 'from-blue-600 via-indigo-600 to-violet-700',
    accentColor: 'bg-cyan-400',
  },
];

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 },
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
};

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [promotionalSlides, setPromotionalSlides] = useState(defaultSlides);

  // Load carousel slides from localStorage
  useEffect(() => {
    try {
      const savedSlides = localStorage.getItem("adminCarouselSlides");
      if (savedSlides) {
        setPromotionalSlides(JSON.parse(savedSlides));
      }
    } catch (error) {
      console.error('Failed to load carousel slides from localStorage:', error);
    }
  }, []);

  // Auto-play carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % promotionalSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [promotionalSlides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const currentSlideData = promotionalSlides[currentSlide];

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className={`absolute inset-0 bg-gradient-to-br ${currentSlideData.bgGradient}`}
          />
        </AnimatePresence>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              x: [0, 30, 0],
              y: [0, -30, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -20, 0],
              y: [0, 20, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-20 left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl"
          />
        </div>

        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-[2px] bg-black/10" />
      </div>

      {/* Main Content */}
      <div className="container-custom relative z-10 flex-1 flex items-center py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center px-4 w-full">
          {/* Left Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${currentSlide}`}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="space-y-8 text-white"
            >
              {/* Badge */}
              <motion.div
                variants={fadeInUp}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30"
              >
                <Sparkles className="w-4 h-4 text-yellow-300" />
                <span className="text-sm font-medium">{currentSlideData.subtitle}</span>
              </motion.div>

              {/* Title */}
              <motion.h1
                variants={fadeInUp}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
              >
                {currentSlideData.title}
              </motion.h1>

              {/* Description */}
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg md:text-xl text-white/90 max-w-xl leading-relaxed"
              >
                {currentSlideData.description}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={fadeInUp}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link to="/shop">
                  <Button className="group relative overflow-hidden bg-white text-gray-900 hover:bg-white/90 text-base h-14 px-8 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                    <span className="relative z-10 flex items-center gap-2">
                      Shop Now
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Button>
                </Link>
                <Link to="/about">
                  <Button 
                    variant="outline" 
                    className="group h-14 px-8 rounded-full border-2 border-white/50 text-white bg-white/10 backdrop-blur-md hover:bg-white/20 hover:border-white transition-all duration-300"
                  >
                    <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                    Watch Story
                  </Button>
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                variants={fadeInUp}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-wrap gap-8 pt-4"
              >
                {[
                  { icon: Star, number: '10K+', label: 'Happy Customers' },
                  { icon: Leaf, number: '100%', label: 'Natural' },
                  { icon: Shield, number: 'Zero', label: 'Preservatives' },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-3 rounded-xl border border-white/20"
                  >
                    <stat.icon className="w-5 h-5 text-yellow-300" />
                    <div>
                      <p className="font-display text-xl font-bold">{stat.number}</p>
                      <p className="text-xs text-white/70">{stat.label}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Right Content - Product Image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`image-${currentSlide}`}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="relative"
            >
              <motion.div
                variants={scaleIn}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="relative aspect-square max-w-lg mx-auto"
              >
                {/* Glowing ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-white/30"
                />
                
                {/* Product Image */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="relative z-10 w-full h-full p-8"
                >
                  <div className="relative w-full h-full rounded-3xl overflow-hidden bg-white/10 backdrop-blur-sm border border-white/30 shadow-2xl">
                    <img
                      src={currentSlideData.image}
                      alt={currentSlideData.title}
                      className="w-full h-full object-cover"
                    />
                    {/* Shine effect */}
                    <motion.div
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
                    />
                  </div>
                </motion.div>

                {/* Floating Badge - Top Left */}
                <motion.div
                  variants={slideInLeft}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  initial="hidden"
                  animate="visible"
                  whileHover={{ scale: 1.1 }}
                  className="absolute -left-4 top-1/4 z-20"
                >
                  <div className="bg-white/20 backdrop-blur-xl p-4 rounded-2xl border border-white/30 shadow-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                        <Leaf className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-white">
                        <p className="font-semibold">100% Organic</p>
                        <p className="text-xs text-white/70">Farm Fresh</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Badge - Bottom Right */}
                <motion.div
                  variants={slideInRight}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  initial="hidden"
                  animate="visible"
                  whileHover={{ scale: 1.1 }}
                  className="absolute -right-4 bottom-1/4 z-20"
                >
                  <div className="bg-white/20 backdrop-blur-xl p-4 rounded-2xl border border-white/30 shadow-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-white">
                        <p className="font-semibold">4.9 Rating</p>
                        <p className="text-xs text-white/70">10K+ Reviews</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-3 rounded-full border border-white/20">
          {promotionalSlides.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => goToSlide(index)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className={`relative h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'w-8 bg-white'
                  : 'w-2 bg-white/40 hover:bg-white/60'
              }`}
            >
              {index === currentSlide && (
                <motion.div
                  layoutId="activeSlide"
                  className="absolute inset-0 bg-white rounded-full"
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 right-8 z-20 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-white/60"
        >
          <span className="text-xs uppercase tracking-widest rotate-90 origin-center">Scroll</span>
          <div className="w-px h-16 bg-gradient-to-b from-white/60 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
