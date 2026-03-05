export interface Product {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  subCategory?: string;
  weights: { label: string; value: number; price: number }[];
  ingredients: string[];
  benefits: string[];
  howToConsume: string;
  storage: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  featured: boolean;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "health-mix-premium",
    name: "Premium Health Mix",
    description: "Our signature blend of 20+ natural ingredients including nuts, seeds, grains, and dried fruits. Made fresh in small batches using traditional recipes. Perfect for building immunity and maintaining overall health.",
    shortDescription: "A nutritious blend of 20+ natural ingredients",
    price: 450,
    originalPrice: 550,
    image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=500",
    images: ["https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=500", "https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?w=500", "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500"],
    category: "Health Mix",
    weights: [
      { label: "100g", value: 100, price: 150 },
      { label: "300g", value: 300, price: 450 },
      { label: "500g", value: 500, price: 700 },
    ],
    ingredients: ["Almonds", "Cashews", "Ragi", "Wheat", "Oats", "Dates", "Jaggery", "Cardamom", "Saffron", "Dry Ginger"],
    benefits: [
      "Boosts immunity naturally",
      "Rich in protein and fiber",
      "Supports digestive health",
      "Natural energy booster",
      "No added sugar or preservatives"
    ],
    howToConsume: "Mix 2 tablespoons with warm milk or water. Can also be added to smoothies, yogurt, or used as a topping for oatmeal.",
    storage: "Store in an airtight container in a cool, dry place. Refrigerate after opening for extended freshness.",
    rating: 4.8,
    reviews: 234,
    inStock: true,
    featured: true,
    badge: "Bestseller"
  },
  {
    id: "immunity-booster",
    name: "Immunity Booster Powder",
    description: "A powerful blend of herbs and spices designed to strengthen your immune system. Made with turmeric, ashwagandha, tulsi, and other Ayurvedic ingredients.",
    shortDescription: "Ayurvedic blend for strong immunity",
    price: 380,
    image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=500",
    images: ["https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=500", "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500"],
    category: "Immunity",
    weights: [
      { label: "100g", value: 100, price: 130 },
      { label: "300g", value: 300, price: 380 },
      { label: "500g", value: 500, price: 600 },
    ],
    ingredients: ["Turmeric", "Ashwagandha", "Tulsi", "Black Pepper", "Ginger", "Amla"],
    benefits: [
      "Strengthens immune system",
      "Anti-inflammatory properties",
      "Reduces stress and anxiety",
      "Improves energy levels"
    ],
    howToConsume: "Add 1 teaspoon to warm water or milk. Best consumed in the morning on an empty stomach.",
    storage: "Keep in a cool, dry place away from direct sunlight.",
    rating: 4.7,
    reviews: 156,
    inStock: true,
    featured: true,
    badge: "New"
  },
  {
    id: "protein-mix",
    name: "Natural Protein Mix",
    description: "Plant-based protein powder made from sprouted grains, nuts, and seeds. Perfect for fitness enthusiasts looking for clean, natural protein sources.",
    shortDescription: "Plant-based protein from natural sources",
    price: 520,
    originalPrice: 620,
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=500",
    images: ["https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=500", "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500"],
    category: "Protein",
    weights: [
      { label: "200g", value: 200, price: 220 },
      { label: "400g", value: 400, price: 520 },
      { label: "600g", value: 600, price: 750 },
    ],
    ingredients: ["Sprouted Ragi", "Peanuts", "Almonds", "Flax Seeds", "Chia Seeds", "Pumpkin Seeds"],
    benefits: [
      "High in plant protein",
      "Supports muscle recovery",
      "Rich in essential amino acids",
      "Easy to digest"
    ],
    howToConsume: "Blend 2-3 tablespoons with milk or your favorite smoothie after workout.",
    storage: "Store in refrigerator for best results.",
    rating: 4.6,
    reviews: 89,
    inStock: true,
    featured: true
  },
  {
    id: "kids-health-mix",
    name: "Kids Nutrition Mix",
    description: "Specially formulated for growing children. A delicious chocolate-flavored health mix that kids love and parents trust.",
    shortDescription: "Nutritious & delicious mix for kids",
    price: 350,
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=500",
    images: ["https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=500", "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500"],
    category: "Kids",
    weights: [
      { label: "150g", value: 150, price: 120 },
      { label: "300g", value: 300, price: 350 },
      { label: "500g", value: 500, price: 550 },
    ],
    ingredients: ["Ragi", "Cocoa", "Dates", "Almonds", "Milk Powder", "Honey"],
    benefits: [
      "Supports healthy growth",
      "Brain development",
      "Strong bones and teeth",
      "Natural sweetness kids love"
    ],
    howToConsume: "Mix 2 tablespoons with warm or cold milk. Can be used to make healthy cookies or energy balls.",
    storage: "Store in an airtight container. Keep away from moisture.",
    rating: 4.9,
    reviews: 312,
    inStock: true,
    featured: true,
    badge: "Top Rated"
  },
  {
    id: "diabetic-friendly",
    name: "Sugar-Free Health Mix",
    description: "A specially crafted blend for diabetics and health-conscious individuals. Made with low glycemic ingredients and natural sweeteners.",
    shortDescription: "Low GI blend for diabetic care",
    price: 480,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500",
    images: ["https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500", "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=500"],
    category: "Diabetic Care",
    weights: [
      { label: "200g", value: 200, price: 200 },
      { label: "400g", value: 400, price: 480 },
      { label: "600g", value: 600, price: 700 },
    ],
    ingredients: ["Fenugreek", "Bitter Gourd", "Jamun Seeds", "Flax Seeds", "Oats", "Stevia"],
    benefits: [
      "Helps maintain blood sugar",
      "Low glycemic index",
      "Rich in fiber",
      "No added sugar"
    ],
    howToConsume: "Take 1 tablespoon with warm water before meals.",
    storage: "Store in a cool, dry place.",
    rating: 4.5,
    reviews: 78,
    inStock: true,
    featured: false
  },
  {
    id: "weight-loss-mix",
    name: "Slim & Fit Mix",
    description: "A metabolism-boosting blend designed to support healthy weight management. Packed with fiber and nutrients to keep you feeling full longer.",
    shortDescription: "Natural weight management support",
    price: 420,
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500",
    images: ["https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500", "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500"],
    category: "Weight Management",
    weights: [
      { label: "150g", value: 150, price: 150 },
      { label: "300g", value: 300, price: 420 },
      { label: "500g", value: 500, price: 650 },
    ],
    ingredients: ["Green Tea Extract", "Garcinia", "Psyllium Husk", "Chia Seeds", "Apple Cider"],
    benefits: [
      "Boosts metabolism",
      "Controls appetite",
      "High fiber content",
      "Natural fat burner"
    ],
    howToConsume: "Mix 1 tablespoon with water or green tea. Best taken 30 minutes before meals.",
    storage: "Keep refrigerated after opening.",
    rating: 4.4,
    reviews: 145,
    inStock: true,
    featured: false
  },
  {
    id: "hair-oil-natural",
    name: "Natural Hair Oil",
    description: "Nourishing hair oil enriched with coconut, almond, and amla extracts. Promotes hair growth, reduces hair fall, and adds natural shine. Made with traditional cold-pressed methods.",
    shortDescription: "Nourishing blend for healthy, shiny hair",
    price: 320,
    originalPrice: 400,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400",
    images: ["https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400"],
    category: "Body Care",
    subCategory: "Hair Care",
    weights: [
      { label: "100ml", value: 100, price: 180 },
      { label: "200ml", value: 200, price: 320 },
      { label: "500ml", value: 500, price: 750 },
    ],
    ingredients: ["Coconut Oil", "Almond Oil", "Amla Extract", "Hibiscus", "Curry Leaves", "Fenugreek"],
    benefits: [
      "Promotes hair growth",
      "Reduces hair fall",
      "Adds natural shine",
      "Strengthens hair roots",
      "Chemical-free formulation"
    ],
    howToConsume: "Apply generously to scalp and hair. Massage gently and leave for 1-2 hours before washing. Use 2-3 times a week for best results.",
    storage: "Store in a cool, dry place away from direct sunlight.",
    rating: 4.6,
    reviews: 189,
    inStock: true,
    featured: true,
    badge: "Bestseller"
  },
  {
    id: "herbal-shampoo",
    name: "Herbal Hair Shampoo",
    description: "Gentle herbal shampoo formulated with natural cleansers and botanical extracts. Suitable for all hair types, maintains scalp health and natural pH balance.",
    shortDescription: "Gentle cleansing with natural herbs",
    price: 280,
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400",
    images: ["https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400"],
    category: "Body Care",
    subCategory: "Hair Care",
    weights: [
      { label: "200ml", value: 200, price: 180 },
      { label: "400ml", value: 400, price: 280 },
      { label: "800ml", value: 800, price: 520 },
    ],
    ingredients: ["Shikakai", "Reetha", "Amla", "Neem", "Aloe Vera", "Bhringraj"],
    benefits: [
      "Gentle on scalp",
      "Natural cleansing",
      "Maintains pH balance",
      "Reduces dandruff",
      "Sulfate-free"
    ],
    howToConsume: "Apply to wet hair, massage into scalp, and rinse thoroughly. Repeat if necessary. Safe for daily use.",
    storage: "Keep in a cool place. Close cap tightly after use.",
    rating: 4.5,
    reviews: 167,
    inStock: true,
    featured: false,
    badge: "New"
  },
  {
    id: "face-cream-glow",
    name: "Natural Glow Face Cream",
    description: "Enriched with saffron, turmeric, and sandalwood. This luxurious face cream brightens skin, reduces dark spots, and provides deep moisturization for a natural glow.",
    shortDescription: "Brightening cream for radiant skin",
    price: 450,
    originalPrice: 550,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400",
    images: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400"],
    category: "Body Care",
    subCategory: "Skin Care",
    weights: [
      { label: "50g", value: 50, price: 280 },
      { label: "100g", value: 100, price: 450 },
      { label: "200g", value: 200, price: 820 },
    ],
    ingredients: ["Saffron", "Turmeric", "Sandalwood", "Almond Oil", "Rose Water", "Glycerin"],
    benefits: [
      "Brightens complexion",
      "Reduces dark spots",
      "Deep moisturization",
      "Anti-aging properties",
      "Natural ingredients"
    ],
    howToConsume: "Apply a small amount to clean face and neck. Massage gently in upward circular motions. Use twice daily for best results.",
    storage: "Store in a cool, dry place. Avoid direct sunlight.",
    rating: 4.7,
    reviews: 234,
    inStock: true,
    featured: true,
    badge: "Bestseller"
  },
  {
    id: "ubtan-face-pack",
    name: "Traditional Ubtan Face Pack",
    description: "Ancient Ayurvedic face pack made with gram flour, turmeric, sandalwood, and rose petals. Removes tan, brightens skin, and deep cleanses pores naturally.",
    shortDescription: "Ayurvedic face pack for glowing skin",
    price: 220,
    image: "https://images.unsplash.com/photo-1556228852-80a43f5e6f6e?w=400",
    images: ["https://images.unsplash.com/photo-1556228852-80a43f5e6f6e?w=400"],
    category: "Body Care",
    subCategory: "Skin Care",
    weights: [
      { label: "100g", value: 100, price: 140 },
      { label: "200g", value: 200, price: 220 },
      { label: "500g", value: 500, price: 520 },
    ],
    ingredients: ["Gram Flour", "Turmeric", "Sandalwood Powder", "Rose Petals", "Neem", "Multani Mitti"],
    benefits: [
      "Removes tan",
      "Brightens skin tone",
      "Deep cleanses pores",
      "Exfoliates dead skin",
      "100% natural"
    ],
    howToConsume: "Mix with milk, rose water, or yogurt to make a paste. Apply evenly on face and neck. Let it dry for 15-20 minutes, then rinse with water. Use 2-3 times a week.",
    storage: "Keep in an airtight container in a cool, dry place.",
    rating: 4.6,
    reviews: 198,
    inStock: true,
    featured: false
  },
  {
    id: "body-lotion-natural",
    name: "Herbal Body Lotion",
    description: "Lightweight, non-greasy body lotion infused with aloe vera, shea butter, and vitamin E. Provides 24-hour moisturization and nourishes all skin types.",
    shortDescription: "Daily moisturization with natural extracts",
    price: 380,
    image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400",
    images: ["https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400"],
    category: "Body Care",
    subCategory: "Skin Care",
    weights: [
      { label: "200ml", value: 200, price: 250 },
      { label: "400ml", value: 400, price: 380 },
      { label: "800ml", value: 800, price: 720 },
    ],
    ingredients: ["Aloe Vera", "Shea Butter", "Vitamin E", "Coconut Oil", "Jojoba Oil", "Lavender Extract"],
    benefits: [
      "24-hour moisturization",
      "Non-greasy formula",
      "Suitable for all skin types",
      "Paraben-free",
      "Natural fragrance"
    ],
    howToConsume: "Apply liberally on clean skin. Massage gently until absorbed. Use daily after bath for best results.",
    storage: "Store in a cool place. Keep cap closed when not in use.",
    rating: 4.5,
    reviews: 156,
    inStock: true,
    featured: false,
    badge: "New"
  }
];

export const categories = [
  "All",
  "Health Mix",
  "Immunity",
  "Protein",
  "Kids",
  "Diabetic Care",
  "Weight Management",
  "Body Care"
];

export const subCategories: { [key: string]: string[] } = {
  "Body Care": ["Hair Care", "Skin Care"]
};
