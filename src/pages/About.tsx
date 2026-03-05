import { Leaf, Heart, Users, Award } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Newsletter from '@/components/Newsletter';

const About = () => {
  const values = [
    {
      icon: Leaf,
      title: 'All Natural',
      description: 'Every ingredient we use is sourced from nature, ensuring purity and quality in every product.',
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Each product is handcrafted with care, following traditional recipes passed down through generations.',
    },
    {
      icon: Users,
      title: 'Community First',
      description: 'We work directly with local farmers and suppliers, supporting sustainable practices.',
    },
    {
      icon: Award,
      title: 'Quality Assured',
      description: 'Rigorous quality checks ensure every batch meets our high standards for taste and nutrition.',
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-hero py-20 md:py-32">
          <div className="container-custom px-4 text-center">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Story</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
              Nourishing Lives,<br />One Spoon at a Time
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              What started as a grandmother's kitchen has grown into a mission to bring 
              authentic, homemade nutrition to every household.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="section-padding">
          <div className="container-custom px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-secondary">
                  <img
                    src="/placeholder.svg"
                    alt="Our Story"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-2xl shadow-elegant max-w-xs">
                  <p className="font-display text-3xl font-bold text-primary">15+</p>
                  <p className="text-muted-foreground">Years of Excellence</p>
                </div>
              </div>

              <div className="space-y-6">
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">About Us</span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                  From Our Kitchen to Your Home
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  MLS FOOD PRODUCT was born from a simple belief: everyone deserves access to wholesome, 
                  nutritious food made without compromise. Our journey began in 2009 when our founder, 
                  inspired by her grandmother's traditional health recipes, decided to share these 
                  treasures with the world.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, we continue that tradition, handcrafting each product using time-tested 
                  recipes and the finest natural ingredients. We never use preservatives, artificial 
                  colors, or added sugars – just pure, honest nutrition.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Every jar that leaves our facility carries not just nutrition, but the love and 
                  care of our dedicated team. We're not just a brand; we're a family committed to 
                  your wellbeing.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-secondary/50">
          <div className="container-custom px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Values</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4">
                What We Stand For
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => (
                <div key={value.title} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding">
          <div className="container-custom px-4 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Start Your Wellness Journey?
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
              Explore our range of natural health products and experience the difference.
            </p>
            <a href="/shop" className="btn-primary inline-flex">
              Explore Our Products
            </a>
          </div>
        </section>

        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default About;
