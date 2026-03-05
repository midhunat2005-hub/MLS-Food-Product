import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Linkedin, ArrowRight } from 'lucide-react';
import mlsLogo from '@/assets/mls-logo.svg';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  const quickLinks = ['Home', 'Shop', 'About Us', 'Contact', 'FAQ'];
  const categories = ['Health Mix', 'Immunity Boosters', 'Protein Powders', 'Kids Nutrition', 'Diabetic Care'];
  const policies = ['Privacy Policy', 'Terms of Service', 'Refund Policy', 'Shipping Policy'];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative bg-gradient-to-b from-background to-secondary/20 border-t border-border/50"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container-custom section-padding px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12"
          >
            {/* Brand Section */}
            <motion.div variants={itemVariants} className="lg:col-span-1 space-y-6">
              <Link to="/" className="inline-block group">
                <motion.img
                  src={mlsLogo}
                  alt="MLS Food Product"
                  className="h-24 w-auto"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
              </Link>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-muted-foreground text-sm leading-relaxed"
              >
                Bringing you 100% natural, homemade health products made with love and care. No preservatives, no added sugar – just pure nutrition.
              </motion.p>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex gap-3"
              >
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    whileHover={{ scale: 1.15, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-all duration-300 group relative"
                  >
                    <social.icon className="w-5 h-5" />
                    <motion.div
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-20 transition-opacity"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants} className="space-y-6">
              <motion.h4
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="font-display text-lg font-semibold text-foreground"
              >
                Quick Links
              </motion.h4>
              <motion.ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    whileHover={{ x: 5 }}
                  >
                    <Link
                      to={link === 'Home' ? '/' : `/${link.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium flex items-center gap-2 group"
                    >
                      <motion.span
                        className="w-1.5 h-1.5 rounded-full bg-primary/0 group-hover:bg-primary transition-colors"
                        whileHover={{ scale: 1.2 }}
                      />
                      {link}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            {/* Categories */}
            <motion.div variants={itemVariants} className="space-y-6">
              <motion.h4
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="font-display text-lg font-semibold text-foreground"
              >
                Categories
              </motion.h4>
              <motion.ul className="space-y-3">
                {categories.map((cat, index) => (
                  <motion.li
                    key={cat}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    whileHover={{ x: 5 }}
                  >
                    <Link
                      to="/shop"
                      className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium flex items-center gap-2 group"
                    >
                      <motion.span
                        className="w-1.5 h-1.5 rounded-full bg-primary/0 group-hover:bg-primary transition-colors"
                        whileHover={{ scale: 1.2 }}
                      />
                      {cat}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            {/* Contact Information */}
            <motion.div variants={itemVariants} className="space-y-6">
              <motion.h4
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="font-display text-lg font-semibold text-foreground"
              >
                Contact Us
              </motion.h4>
              <motion.ul className="space-y-4">
                {[
                  { icon: MapPin, text: '123 Wellness Street, Organic District, Natural City - 560001' },
                  { icon: Phone, text: '+91 98765 43210' },
                  { icon: Mail, text: 'hello@mlsfoodproduct.com' },
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + index * 0.08 }}
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-3 text-sm text-muted-foreground group"
                  >
                    <motion.div
                      whileHover={{ rotate: 20, scale: 1.1 }}
                      className="w-5 h-5 flex-shrink-0 mt-0.5 text-primary group-hover:text-primary transition-colors"
                    >
                      <item.icon className="w-5 h-5" />
                    </motion.div>
                    <span className="group-hover:text-foreground transition-colors font-medium">
                      {item.text}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            {/* Newsletter */}
            <motion.div variants={itemVariants} className="space-y-6">
              <motion.h4
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="font-display text-lg font-semibold text-foreground"
              >
                Newsletter
              </motion.h4>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground text-sm"
              >
                Subscribe to get special offers and updates.
              </motion.p>

              <motion.form
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="flex relative"
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2.5 rounded-l-full text-sm bg-secondary/50 border border-border focus:outline-none focus:border-primary transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2.5 bg-primary text-primary-foreground rounded-r-full hover:bg-primary/90 transition-colors font-medium text-sm"
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.form>
            </motion.div>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8"
          />

          {/* Bottom Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-center gap-6"
          >
            <motion.p className="text-muted-foreground text-sm">
              © {currentYear} MLS FOOD PRODUCT. All rights reserved.
            </motion.p>

            <motion.div
              className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {policies.map((policy, index) => (
                <motion.a
                  key={policy}
                  href="#"
                  whileHover={{ color: '#8B5CF6' }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="transition-colors hover:text-primary"
                >
                  {policy}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
