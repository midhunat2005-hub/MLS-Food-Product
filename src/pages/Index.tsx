import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import FeaturedProducts from '@/components/FeaturedProducts';
import BestMovingProducts from '@/components/BestMovingProducts';
import Testimonials from '@/components/Testimonials';
import Newsletter from '@/components/Newsletter';
import { useState, useEffect } from 'react';

const Index = () => {
  const [videos, setVideos] = useState([
    {
      id: 1,
      url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      title: "Health Mix Preparation",
      thumbnail: "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=400&h=600&fit=crop"
    },
    {
      id: 2,
      url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      title: "Fresh Ingredients",
      thumbnail: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=600&fit=crop"
    },
    {
      id: 3,
      url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      title: "Packaging Process",
      thumbnail: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=600&fit=crop"
    },
    {
      id: 4,
      url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      title: "Customer Reviews",
      thumbnail: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=400&h=600&fit=crop"
    }
  ]);

  useEffect(() => {
    // Load videos from localStorage (admin-managed)
    try {
      const savedVideos = localStorage.getItem("adminVideos");
      if (savedVideos) {
        setVideos(JSON.parse(savedVideos));
      }
    } catch (error) {
      console.error('Failed to load videos from localStorage:', error);
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Features />
        <FeaturedProducts />
        
        {/* Video Section - Shop What You Like */}
        <section className="py-20 px-4 bg-[#EFE3D8]">
          <div className="container mx-auto">
            <h2 className="text-4xl font-display font-bold text-center mb-4 text-gray-800">
              Shop What You Like
            </h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
              Experience our products in action. Watch how we prepare and package our premium health foods.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
              {videos.map((video) => (
                <div key={video.id} className="group relative aspect-[9/16] rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                  <video 
                    className="w-full h-full object-cover"
                    poster={video.thumbnail}
                    controls
                    playsInline
                  >
                    <source src={video.url} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <p className="text-white font-semibold text-sm">{video.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <BestMovingProducts />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
