'use client'

import Link from 'next/link'
import { ArrowRight, Clock3, Flame, ShieldCheck, Star, Truck, UtensilsCrossed } from 'lucide-react'
import { Button } from '@/components/ui/button'

const quickFacts = [
  { value: '25-30', label: 'mins delivery', icon: Clock3 },
  { value: '4.9/5', label: 'family rating', icon: Star },
  { value: '40+', label: 'menu favorites', icon: UtensilsCrossed },
]

const featureCards = [
  {
    title: 'Freshly prepared',
    description: 'Every meal is cooked with crisp ingredients and delivered hot.',
    icon: Flame,
  },
  {
    title: 'Fast & reliable',
    description: 'Quick delivery windows and smooth order tracking for every craving.',
    icon: Truck,
  },
  {
    title: 'Quality first',
    description: 'Trusted menu staples, clean ingredients, and a stress-free checkout.',
    icon: ShieldCheck,
  },
]

const featuredItems = [
  {
    name: 'Cheese Loaded Fries',
    description: 'Crispy fries topped with melted cheese and a rich finish.',
    price: '₹99',
    image: '/food/french-fries.png',
    badge: 'Hot pick',
  },
  {
    name: 'Veg Pizza',
    description: 'A loaded pizza perfect for quick bites and family sharing.',
    price: '₹140',
    image: '/food/pizza.png',
    badge: 'Popular',
  },
  {
    name: 'Vanilla Milk Shake',
    description: 'Creamy shake with smooth vanilla flavor and chilled finish.',
    price: '₹79',
    image: '/food/milkshake.png',
    badge: 'Fresh',
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fffaf5]">
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.28em] text-orange-700">
                Little Palm Cafe
              </div>
              <div className="space-y-3">
                <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground leading-none">
                  Fresh bites, fast delivery, all in one place.
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl">
                  From fries to pizza, chat, milkshakes, and sandwiches — order your comfort favorites and enjoy quick service with every bite.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/food" className="flex-1 sm:flex-none">
                  <Button className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full">
                    Order Now <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/shop" className="flex-1 sm:flex-none">
                  <Button variant="outline" className="w-full sm:w-auto border-orange-200 bg-white text-foreground font-semibold px-8 py-3 rounded-full hover:bg-orange-50">
                    Browse Shop
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {quickFacts.map((fact) => (
                  <div key={fact.label} className="rounded-2xl bg-white border border-orange-100 p-4 text-center shadow-sm">
                    <fact.icon className="w-5 h-5 text-orange-500 mx-auto mb-2" />
                    <p className="text-xl font-bold text-foreground">{fact.value}</p>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{fact.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-orange-200/30 blur-3xl rounded-full" />
              <div className="relative overflow-hidden rounded-[2rem] border border-orange-200 bg-white shadow-xl">
                <img
                  src="/cafe-banner.png"
                  alt="Little Palm Cafe food spread"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.28em] backdrop-blur">
                    Chef's favorite
                  </div>
                  <h2 className="mt-3 text-2xl md:text-3xl font-bold">Comfort food made craveable</h2>
                  <p className="mt-2 text-sm text-orange-50 max-w-md">
                    Crispy snacks, juicy burgers, fresh juices, and chilled shakes — all curated for quick comfort.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {featureCards.map((card) => (
              <article key={card.title} className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center mb-4">
                  <card.icon className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{card.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-600">Top picks</p>
              <h2 className="mt-2 text-3xl font-bold text-foreground">Popular favorites this week</h2>
            </div>
            <Link href="/food">
              <Button variant="outline" className="border-orange-200 bg-white hover:bg-orange-50 rounded-full">
                View full menu <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {featuredItems.map((item) => (
              <article key={item.name} className="group rounded-3xl border border-orange-100 bg-white p-4 shadow-sm hover:shadow-lg transition-all duration-200">
                <div className="relative h-40 overflow-hidden rounded-2xl bg-orange-50">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-orange-600 shadow-sm">
                    {item.badge}
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{item.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <span className="rounded-full bg-orange-50 px-3 py-1 text-sm font-bold text-orange-600">{item.price}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-r from-orange-500 to-amber-500 p-6 md:p-8 text-white shadow-lg">
            <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-orange-100">Craving something quick?</p>
                <h2 className="mt-3 text-3xl md:text-4xl font-black">Order a full meal, snack, or drink in minutes.</h2>
                <p className="mt-3 text-sm md:text-base text-orange-50 max-w-xl">
                  Little Palm Cafe brings snacks, burgers, shakes, and chat together in one easy menu with hot delivery and easy cart checkout.
                </p>
                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <Link href="/food">
                    <Button className="bg-white text-orange-600 hover:bg-orange-50 font-semibold rounded-full px-6 py-3">
                      See menu
                    </Button>
                  </Link>
                  <Link href="/cart">
                    <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 rounded-full px-6 py-3">
                      View cart
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Burgers', icon: '🍔' },
                  { label: 'Chat', icon: '🥗' },
                  { label: 'Juices', icon: '🧃' },
                  { label: 'Shakes', icon: '🥤' },
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl border border-white/20 bg-white/10 p-4 backdrop-blur">
                    <div className="text-3xl">{item.icon}</div>
                    <p className="mt-3 text-lg font-bold text-white">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
