import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Fitness Enthusiast',
    image: '/placeholder.svg',
    rating: 5,
    text: 'The Premium Health Mix has become a staple in my morning routine. I can feel the difference in my energy levels throughout the day. Truly natural and delicious!',
  },
  {
    name: 'Rajesh Kumar',
    role: 'Working Professional',
    image: '/placeholder.svg',
    rating: 5,
    text: 'As someone with a busy schedule, these products are a lifesaver. The immunity booster helped me stay healthy even during flu season. Highly recommend!',
  },
  {
    name: 'Anita Patel',
    role: 'Mother of Two',
    image: '/placeholder.svg',
    rating: 5,
    text: 'My kids absolutely love the Kids Nutrition Mix! It\'s so hard to get them to eat healthy, but they ask for this every day. Thank you for making nutrition fun!',
  },
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-gradient-hero">
      <div className="container-custom px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Testimonials</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground text-lg">
            Don't just take our word for it – hear from our happy customers
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="bg-card rounded-2xl p-8 relative shadow-elegant opacity-0 animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s`, animationFillMode: 'forwards' }}
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Quote className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4 pt-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover bg-secondary"
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
