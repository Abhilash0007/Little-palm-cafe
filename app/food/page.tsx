'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { Search, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/lib/store'
import Link from 'next/link'

interface MenuItem {
  id: string
  name: string
  price: number
  category: string
  description?: string
  image?: string
}

const CAFE_DATA = {
  name: 'Little Palm Cafe',
  rating: 4.5,
  deliveryTime: '25-30 mins',
  distance: '2.5 km away',
  image: '/cafe-banner.jpg',
}

const MENU_DATA: MenuItem[] = [
  // Kids Menu
  { id: 'k1', name: 'French Fries Salted', price: 70, category: 'Kids Menu', image: '/food/french-fries.png' },
  { id: 'k2', name: 'French Fries Pepperoni', price: 80, category: 'Kids Menu', image: '/food/french-fries.png' },
  { id: 'k3', name: 'French Fries Cheese Loaded', price: 99, category: 'Kids Menu', image: '/food/french-fries.png' },
  { id: 'k4', name: 'Potato Smiles', price: 99, category: 'Kids Menu', image: '/food/french-fries.png' },
  { id: 'k5', name: 'Veg Burger', price: 70, category: 'Kids Menu', image: '/food/burger.png' },
  { id: 'k6', name: 'Cheese Burger', price: 99, category: 'Kids Menu', image: '/food/burger.png' },
  { id: 'k7', name: 'Grilled Veg Burger', price: 99, category: 'Kids Menu', image: '/food/burger.png' },
  { id: 'k8', name: 'Cheese Grilled Burger', price: 120, category: 'Kids Menu', image: '/food/burger.png' },
  { id: 'k9', name: 'Sweet Corn Cup', price: 70, category: 'Kids Menu', image: '/food/french-fries.png' },
  { id: 'k10', name: 'Corn Cheese Ball', price: 99, category: 'Kids Menu', image: '/food/french-fries.png' },

  // Chat Menu
  { id: 'c1', name: 'Golgappa', price: 60, category: 'Chat Menu', image: '/food/chat.png' },
  { id: 'c2', name: 'Masala Puri', price: 60, category: 'Chat Menu', image: '/food/chat.png' },
  { id: 'c3', name: 'Dahi Puri', price: 70, category: 'Chat Menu', image: '/food/chat.png' },
  { id: 'c4', name: 'Sev Puri', price: 60, category: 'Chat Menu', image: '/food/chat.png' },
  { id: 'c5', name: 'Bhel Puri', price: 60, category: 'Chat Menu', image: '/food/chat.png' },
  { id: 'c6', name: 'Raj Kachori', price: 110, category: 'Chat Menu', image: '/food/chat.png' },
  { id: 'c7', name: 'Lays Chat', price: 70, category: 'Chat Menu', image: '/food/chat.png' },
  { id: 'c8', name: 'Pav Bhaji', price: 99, category: 'Chat Menu', image: '/food/chat.png' },
  { id: 'c9', name: 'Cholo Bhatura', price: 120, category: 'Chat Menu', image: '/food/chat.png' },
  { id: 'c10', name: 'Dahi Paddi Chat', price: 70, category: 'Chat Menu', image: '/food/chat.png' },
  { id: 'c11', name: 'Cron Chat', price: 70, category: 'Chat Menu', image: '/food/chat.png' },
  { id: 'c12', name: 'Peanut Chat', price: 70, category: 'Chat Menu', image: '/food/chat.png' },
  { id: 'c13', name: 'Cheese Pav Bhaji', price: 110, category: 'Chat Menu', image: '/food/chat.png' },
  { id: 'c14', name: 'Paneer Pav Bhaji', price: 110, category: 'Chat Menu', image: '/food/chat.png' },
  { id: 'c15', name: 'Cheese Bhel', price: 80, category: 'Chat Menu', image: '/food/chat.png' },

  // Juices
  { id: 'j1', name: 'Apple', price: 119, category: 'Juices', image: '/food/juice.png' },
  { id: 'j2', name: 'Orange', price: 119, category: 'Juices', image: '/food/juice.png' },
  { id: 'j3', name: 'Watermelon', price: 99, category: 'Juices', image: '/food/juice.png' },
  { id: 'j4', name: 'Pomegrante', price: 119, category: 'Juices', image: '/food/juice.png' },
  { id: 'j5', name: 'Mosambi', price: 99, category: 'Juices', image: '/food/juice.png' },
  { id: 'j6', name: 'Pineapple', price: 99, category: 'Juices', image: '/food/juice.png' },

  // Mocktails & Milk Shakes
  { id: 'm1', name: 'Mocktail', price: 119, category: 'Beverages', image: '/food/milkshake.png' },
  { id: 'm2', name: 'Mini Mojito', price: 119, category: 'Beverages', image: '/food/milkshake.png' },
  { id: 'm3', name: 'Blue Lagoon', price: 119, category: 'Beverages', image: '/food/milkshake.png' },
  { id: 'm4', name: 'Apple Mojito', price: 119, category: 'Beverages', image: '/food/milkshake.png' },
  { id: 'm5', name: 'Butter Milk', price: 79, category: 'Beverages', image: '/food/milkshake.png' },
  { id: 'm6', name: 'Rose Milk (Bottle)', price: 79, category: 'Beverages', image: '/food/milkshake.png' },
  { id: 'm7', name: 'Vanilla Milk Shake', price: 79, category: 'Beverages', image: '/food/milkshake.png' },
  { id: 'm8', name: 'Strawberry Milk Shake', price: 89, category: 'Beverages', image: '/food/milkshake.png' },
  { id: 'm9', name: 'Chocolate Milk Shake', price: 89, category: 'Beverages', image: '/food/milkshake.png' },
  { id: 'm10', name: 'Paan Milk Shake', price: 89, category: 'Beverages', image: '/food/milkshake.png' },
  { id: 'm11', name: 'Oreo Milk Shake', price: 89, category: 'Beverages', image: '/food/milkshake.png' },
  { id: 'm12', name: 'Sitaphal Milk Shake', price: 89, category: 'Beverages', image: '/food/milkshake.png' },
  { id: 'm13', name: 'Lassi Sweet', price: 89, category: 'Beverages', image: '/food/milkshake.png' },

  // Snacks
  { id: 's1', name: 'Samosa', price: 30, category: 'Snacks', image: '/food/samosa.png' },
  { id: 's2', name: 'Kachori', price: 35, category: 'Snacks', image: '/food/samosa.png' },
  { id: 's3', name: 'Mirchi Bhaji', price: 35, category: 'Snacks', image: '/food/samosa.png' },
  { id: 's4', name: 'Aloo Vada', price: 35, category: 'Snacks', image: '/food/samosa.png' },
  { id: 's5', name: 'Vada Pav', price: 40, category: 'Snacks', image: '/food/samosa.png' },
  { id: 's6', name: 'Samosa Pav', price: 40, category: 'Snacks', image: '/food/samosa.png' },
  { id: 's7', name: 'Dabeli', price: 50, category: 'Snacks', image: '/food/samosa.png' },
  { id: 's8', name: 'Paneer Pokda', price: 40, category: 'Snacks', image: '/food/samosa.png' },
  { id: 's9', name: 'Dhokla', price: 35, category: 'Snacks', image: '/food/samosa.png' },
  { id: 's10', name: 'Paneer 65 (Dry)', price: 80, category: 'Snacks', image: '/food/samosa.png' },
  { id: 's11', name: 'Gobi 65 (Dry)', price: 80, category: 'Snacks', image: '/food/samosa.png' },
  { id: 's12', name: 'Cheese Vada Pav', price: 50, category: 'Snacks', image: '/food/samosa.png' },

  // Sandwiches
  { id: 'sw1', name: 'Bombay Sandwhich', price: 120, category: 'Sandwich & Pizza', image: '/food/sandwich.png' },
  { id: 'sw2', name: 'Veg Sandwhich', price: 80, category: 'Sandwich & Pizza', image: '/food/sandwich.png' },
  { id: 'sw3', name: 'Veg Grilled Sandwhich', price: 90, category: 'Sandwich & Pizza', image: '/food/sandwich.png' },
  { id: 'sw4', name: 'Veg Cheese Sandwhich', price: 99, category: 'Sandwich & Pizza', image: '/food/sandwich.png' },
  { id: 'sw5', name: 'Veg Cheese Grilled Sandwhich', price: 110, category: 'Sandwich & Pizza', image: '/food/sandwich.png' },
  { id: 'sw6', name: 'Veg Schezwan Grilled Sandwhich', price: 110, category: 'Sandwich & Pizza', image: '/food/sandwich.png' },
  { id: 'sw7', name: 'Paneer Grilles Sandwhich', price: 110, category: 'Sandwich & Pizza', image: '/food/sandwich.png' },

  // Pizza
  { id: 'p1', name: 'Veg Pizza', price: 140, category: 'Sandwich & Pizza', image: '/food/pizza.png' },
  { id: 'p2', name: 'Cheese Pizza', price: 150, category: 'Sandwich & Pizza', image: '/food/pizza.png' },
  { id: 'p3', name: 'Paneer Tikka Pizza', price: 150, category: 'Sandwich & Pizza', image: '/food/pizza.png' },
  { id: 'p4', name: 'Veg Schezwan Pizza', price: 150, category: 'Sandwich & Pizza', image: '/food/pizza.png' },
  { id: 'p5', name: 'Corn Cheese Pizza', price: 150, category: 'Sandwich & Pizza', image: '/food/pizza.png' },

  // Momos
  { id: 'mo1', name: 'Veg Momos', price: 89, category: 'Snacks', image: '/food/momos.png' },
  { id: 'mo2', name: 'Paneer Momos', price: 109, category: 'Snacks', image: '/food/momos.png' },
  { id: 'mo3', name: 'Cheese Momos', price: 119, category: 'Snacks', image: '/food/momos.png' },
]

const CATEGORIES = [
  'Kids Menu',
  'Chat Menu',
  'Snacks',
  'Sandwich & Pizza',
  'Juices',
  'Beverages',
]

function MenuItemCard({ item, onAddToCart }: { item: MenuItem; onAddToCart: (item: MenuItem) => void }) {
  return (
    <article className="group bg-white rounded-3xl border border-orange-100 shadow-sm hover:shadow-xl transition-all duration-200 overflow-hidden">
      <div className="relative h-36 bg-gradient-to-br from-orange-100 via-orange-50 to-amber-50 overflow-hidden">
        <div className="absolute top-3 left-3 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-orange-600 shadow-sm">
          {item.category}
        </div>
        <Image
          src={item.image || '/placeholder.svg'}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
          className="object-cover"
        />
      </div>
      <div className="p-4 space-y-3">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold text-base text-foreground line-clamp-2">{item.name}</h3>
            <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-semibold text-orange-600">Popular</span>
          </div>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {item.description || 'Freshly prepared with premium ingredients.'}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-bold text-primary">₹{item.price}</p>
            <p className="text-[10px] text-muted-foreground">Includes taxes</p>
          </div>
          <Button
            onClick={() => onAddToCart(item)}
            size="sm"
            className="bg-orange-500 hover:bg-orange-600 text-white h-9 rounded-full px-3"
          >
            <ShoppingCart className="w-4 h-4 mr-1" />
            Add
          </Button>
        </div>
      </div>
    </article>
  )
}

export default function FoodPage() {
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0])
  const [searchQuery, setSearchQuery] = useState('')
  const categoryScrollRef = useRef<HTMLDivElement>(null)
  const cartItems = useCartStore((state) => state.items)
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = (item: MenuItem) => {
    addItem({
      id: item.id,
      productId: item.id,
      productName: item.name,
      price: item.price,
      quantity: 1,
      image: item.image || '/food-placeholder.jpg',
    })
  }

  const filteredItems = MENU_DATA.filter((item) => {
    const matchesCategory = item.category === selectedCategory
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)

  return (
    <div className="min-h-screen bg-[#fffaf5] pb-24">
      <div className="sticky top-16 z-30 bg-[#fffaf5]/95 backdrop-blur border-b border-orange-100">
        <div className="max-w-6xl mx-auto px-4 py-5">
          <div className="flex items-start justify-between gap-4 mb-4">
            {/* <div> */}
              {/* <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-600">
                Little Palm Cafe
              </div> */}
              {/* <h1 className="mt-2 text-3xl md:text-4xl font-black text-foreground">Fresh bites, fast delivery</h1> */}
              {/* <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <span className="rounded-full bg-white px-2.5 py-1 border border-orange-100">⭐ {CAFE_DATA.rating}</span>
                <span className="rounded-full bg-white px-2.5 py-1 border border-orange-100">{CAFE_DATA.deliveryTime}</span>
                <span className="rounded-full bg-white px-2.5 py-1 border border-orange-100">{CAFE_DATA.distance}</span>
              </div>
            </div> */}
            {/* <Link href="/cart">
              <Button variant="outline" className="relative border-orange-200 bg-white shadow-sm rounded-full">
                <ShoppingCart className="w-5 h-5 text-orange-600" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] font-bold rounded-full h-5 min-w-5 px-1 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link> */}
          </div>

          <div className="relative rounded-2xl bg-white border border-orange-100 shadow-sm px-3 py-2 flex items-center gap-3">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search menu, burgers, juices..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent outline-none text-sm"
            />
          </div>

          <div
            ref={categoryScrollRef}
            className="mt-3 overflow-x-auto flex gap-2 scrollbar-hide"
            style={{ scrollBehavior: 'smooth' }}
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'bg-white text-foreground border border-orange-100 hover:bg-orange-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <section className="rounded-3xl bg-gradient-to-r from-orange-500 to-amber-500 p-5 text-white shadow-lg">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-orange-100">Today&apos;s special</p>
              <h2 className="mt-2 text-2xl md:text-3xl font-black">Cheese Loaded Fries & Fresh Juices</h2>
              <p className="mt-2 text-sm text-orange-50 max-w-xl">Order from Little Palm Cafe and enjoy vibrant comfort food delivered hot in under 30 minutes.</p>
            </div>
            <div className="hidden md:flex items-center justify-center rounded-2xl bg-white/20 px-4 py-3 backdrop-blur">
              <span className="text-5xl">🍔</span>
            </div>
          </div>
        </section>

        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredItems.map((item) => (
              <MenuItemCard key={item.id} item={item} onAddToCart={handleAddToCart} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-orange-200 bg-white p-10 text-center">
            <p className="text-lg font-semibold text-foreground">No items found</p>
            <p className="text-sm text-muted-foreground mt-1">Try another category or search term.</p>
          </div>
        )}
      </div>

      {cartCount > 0 && (
        <Link href="/cart" className="fixed bottom-4 left-4 right-4 z-40 sm:left-auto sm:right-4">
          <div className="w-full sm:w-auto rounded-full bg-orange-500 px-4 py-3 text-white shadow-lg flex items-center justify-between gap-3 sm:justify-start">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/20 px-2 py-1 text-xs font-bold">{cartCount}</span>
              <span className="text-sm font-semibold">View cart</span>
            </div>
            <span className="text-sm font-bold">₹{cartTotal}</span>
          </div>
        </Link>
      )}
    </div>
  )
}
