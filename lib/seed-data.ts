export const BABY_CATEGORIES = [
  { id: 'feeding', name: 'Feeding', slug: 'feeding', description: 'Bottles, formula, and feeding accessories' },
  { id: 'diapers', name: 'Diapers & Wipes', slug: 'diapers-wipes', description: 'Premium diapers and baby wipes' },
  { id: 'clothing', name: 'Clothing', slug: 'clothing', description: 'Comfortable baby clothes and outfits' },
  { id: 'toys', name: 'Toys & Games', slug: 'toys-games', description: 'Educational and fun toys for babies' },
  { id: 'sleep', name: 'Sleep & Bedding', slug: 'sleep-bedding', description: 'Cribs, mattresses, and bedding' },
  { id: 'health', name: 'Health & Safety', slug: 'health-safety', description: 'Baby monitors, thermometers, and safety gear' },
  { id: 'transport', name: 'Travel & Transport', slug: 'travel-transport', description: 'Strollers, car seats, and carriers' },
  { id: 'bathing', name: 'Bathing & Hygiene', slug: 'bathing-hygiene', description: 'Bath products and grooming essentials' },
  { id: 'furniture', name: 'Furniture', slug: 'furniture', description: 'Changing tables, storage, and decor' },
  { id: 'gear', name: 'Gear & Accessories', slug: 'gear-accessories', description: 'Various baby gear and accessories' },
];

const productNames = {
  feeding: [
    'Premium Silicone Baby Bottle Set', 'Anti-Colic Feeding Bottle', 'Baby Food Processor',
    'Bottle Warmer with LCD Display', 'Sterilizer Bottle Sterilizer', 'Baby Spoon Set',
    'High Chair Dining Set', 'Portable Feeding Chair', 'Baby Bibs Pack', 'Teething Ring',
    'Milk Storage Bags', 'Nipple Shields Set', 'Bottle Brush Set', 'Breast Pump Electric',
  ],
  diapers: [
    'Ultra Soft Baby Diapers Pack', 'Premium Newborn Diapers', 'Eco-Friendly Diapers',
    'Gentle Baby Wipes Mega Pack', 'Extra Soft Wipes', 'Diaper Rash Cream', 'Nappy Pail Deodorizer',
    'Disposable Changing Pads', 'Diaper Organizer Bag', 'Baby Powder Natural',
    'Organic Nappy Cream', 'Wetness Indicator Diapers', 'Nighttime Diapers',
  ],
  clothing: [
    'Organic Cotton Baby Onesie', 'Soft Baby Romper', 'Cute Baby Hoodie', 'Baby Mittens Set',
    'Warm Baby Socks Pack', 'Baby Dress with Matching Bonnet', 'Newborn Starter Set',
    'Sleeping Suit Baby', 'Warm Winter Jacket', 'Baby Hat and Scarf Set',
    'Adjustable Baby Pants', 'Swaddle Wraps Cotton', 'Baby Cardigan Sweater',
  ],
  toys: [
    'Soft Sensory Rattle Set', 'Tummy Time Playmat', 'Baby Gym with Hanging Toys', 'Interactive Music Toy',
    'Teething Toys Silicone', 'Crinkle Paper Toys', 'Baby Mirror Play Toy', 'Stacking Rings Toy',
    'Soft Plush Animals', 'Early Learning Cube', 'Colorful Soft Blocks', 'Baby Mobile',
    'Cause and Effect Toys', 'Developmental Activity Gym',
  ],
  sleep: [
    'Organic Cotton Crib Sheet Set', 'Waterproof Mattress Protector', 'Baby Pillow Support',
    'Thermal Baby Duvet', 'Blackout Curtains for Nursery', 'Crib Mobile with Music',
    'Safe Sleep Pod', 'Breathable Mesh Crib Liner', 'Temperature Sensitive Sleep Sack',
    'White Noise Machine', 'Nursery Nightlight LED', 'Crib Bumper Pads',
  ],
  health: [
    'Digital Baby Thermometer', 'Smart Baby Monitor with Camera', 'Baby Heartbeat Monitor',
    'Safety Gate for Stairs', 'Socket Covers Pack', 'Baby Medicine Dispenser', 'Nasal Aspirator',
    'First Aid Kit for Babies', 'UV Sterilizer Wand', 'Door Handle Lock',
    'Non-Contact Thermometer', 'Humidifier for Nursery', 'Air Purifier Baby Safe',
  ],
  transport: [
    'Lightweight Stroller with Canopy', 'Reversible Baby Carriage', 'Jogging Stroller', 'Compact Pushchair',
    'Baby Car Seat Infant', 'Car Seat Base', 'Stroller Organizer', 'Baby Carrier Wrap',
    'Travel System Combo', 'Umbrella Stroller Compact', 'Booster Seat', 'Stroller Cup Holder',
  ],
  bathing: [
    'Soft Baby Bathtub', 'Bath Temperature Thermometer', 'Baby Bath Mat Non-Slip', 'Hooded Baby Towel Set',
    'Gentle Baby Wash', 'Hypoallergenic Baby Shampoo', 'Bath Toys Collection', 'Bathing Sponge Soft',
    'Baby Grooming Kit', 'Cradle Cap Brush', 'Natural Baby Lotion', 'Baby Bath Kneeler',
  ],
  furniture: [
    'Changing Table with Drawers', 'Dresser Chest Storage', 'Crib Bumper Set', 'Wall Shelves Set',
    'Toy Organizer Basket', 'Closet Dividers', 'Room Organizer System', 'Storage Bins Set',
    'Closet Rod Extender', 'Wall Decal Stickers', 'Wallpaper Nursery', 'Curtain Rod with Rings',
  ],
  gear: [
    'Universal Stroller Tray', 'Diaper Bag Backpack', 'Travel Crib Portable', 'Play Pen Safe',
    'Baby Gate Pressure Mount', 'Bottle Insulated Bag', 'Pacifier Holder Clip', 'Baby Sling Wrap',
    'Wipe Warmer Dispenser', 'Night Light Projector', 'Blackout Blind Portable', 'Portable Fan',
  ],
};

const descriptions = [
  'Premium quality product designed for your baby\'s comfort and safety.',
  'Made with safe, non-toxic materials suitable for newborns and infants.',
  'Trusted by parents worldwide for reliability and durability.',
  'Ergonomic design ensures comfort for both baby and parents.',
  'Easy to clean and maintain for busy parents.',
  'ISO certified and safety tested for peace of mind.',
  'Perfect gift for baby showers and new parents.',
  'Versatile product that grows with your child.',
  'Doctor recommended for optimal development.',
  'Hypoallergenic and dermatologically tested.',
];

const categoryImages: Record<string, string> = {
  feeding: '/products/feeding.jpg',
  diapers: '/products/diapers.jpg',
  clothing: '/products/clothing.jpg',
  toys: '/products/toys.jpg',
  sleep: '/products/sleep.jpg',
  health: '/products/health.jpg',
  transport: '/products/transport.jpg',
  bathing: '/products/bathing.jpg',
  furniture: '/products/furniture.jpg',
  gear: '/products/gear.jpg',
};

function stableHash(input: string) {
  let hash = 2166136261;

  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

function stableRandom(seed: string) {
  return stableHash(seed) / 4294967296;
}

export function generateDummyProducts(count: number = 120) {
  const products = [];
  let productId = 1;

  for (const category of BABY_CATEGORIES) {
    const categoryProducts = productNames[category.id as keyof typeof productNames] || [];
    const itemsPerCategory = Math.ceil(count / BABY_CATEGORIES.length);

    for (let i = 0; i < itemsPerCategory && productId <= count; i++) {
      const nameIndex = i % categoryProducts.length;
      const name = categoryProducts[nameIndex];
      const seed = `${category.id}-${productId}-${i}`;
      const price = Math.floor(stableRandom(`${seed}:price`) * 8000) + 500;
      const discountChance = stableRandom(`${seed}:discountChance`);
      const discount = discountChance > 0.5
        ? Math.floor(price * (0.1 + stableRandom(`${seed}:discount`) * 0.3))
        : null;
      const imageUrl = categoryImages[category.id] || `/api/placeholder?size=300&product=${productId}&category=${category.id}`;

      products.push({
        id: `product-${productId}`,
        name: `${name} #${i + 1}`,
        description: descriptions[Math.floor(stableRandom(`${seed}:description`) * descriptions.length)],
        price,
        discounted_price: discount ? price - discount : undefined,
        quantity_in_stock: Math.floor(stableRandom(`${seed}:quantity`) * 100) + 10,
        category_id: category.id,
        category_name: category.name,
        rating: (stableRandom(`${seed}:rating`) * 2 + 3.5).toFixed(1),
        total_reviews: Math.floor(stableRandom(`${seed}:reviews`) * 500),
        image_url: imageUrl,
      });
      productId++;
    }
  }

  return products;
}

export const DUMMY_PRODUCTS = generateDummyProducts(120);
