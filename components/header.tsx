'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useCartStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { UtensilsCrossed, ShoppingCart, User, LogOut, Menu, X, Package } from 'lucide-react'

export function Header() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const cartItems = useCartStore((state) => state.items)

  useEffect(() => {
    const supabase = createClient()
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()
  }, [])

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    setUser(null)
    router.push('/')
  }

  const cartTotal = cartItems.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <header className="sticky top-0 z-50 bg-[#fffdf9]/95 backdrop-blur border-b border-orange-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-orange-600 hover:opacity-85 transition">
            <div className="bg-orange-500 p-1.5 rounded-md">
              <UtensilsCrossed className="w-5 h-5 text-white" />
            </div>
            <span className="hidden sm:inline text-foreground font-semibold">Little Palm Cafe</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition">
              Home
            </Link>
            <Link href="/shop" className="text-sm font-medium text-foreground hover:text-primary transition">
              Shop
            </Link>
            <Link href="/food" className="text-sm font-medium text-foreground hover:text-primary transition">
              Food
            </Link>
            <Link href="/about" className="text-sm font-medium text-foreground hover:text-primary transition">
              About
            </Link>
            <Link href="/contact" className="text-sm font-medium text-foreground hover:text-primary transition">
              Contact
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Cart Button */}
            <Link href="/cart">
              <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-orange-50"
              >
                <ShoppingCart className="w-5 h-5 text-orange-600" />
                {cartTotal > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartTotal}
                  </span>
                )}
              </Button>
            </Link>

            {/* User Menu */}
            {user ? (
              <div className="hidden md:flex items-center gap-1">
                <Link href="/orders">
                  <Button variant="ghost" size="icon" className="hover:bg-muted" title="Orders">
                    <Package className="w-5 h-5 text-foreground" />
                  </Button>
                </Link>
                <Link href="/profile">
                  <Button variant="ghost" size="icon" className="hover:bg-muted" title="Profile">
                    <User className="w-5 h-5 text-foreground" />
                  </Button>
                </Link>
                <Button
                  onClick={handleLogout}
                  variant="ghost"
                  size="icon"
                  className="hover:bg-muted"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5 text-foreground" />
                </Button>
              </div>
            ) : (
              <div className="hidden md:flex gap-2">
                <Link href="/auth/login">
                  <Button variant="outline" size="sm" className="border-orange-200 text-orange-700 hover:bg-orange-50">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/sign-up">
                  <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white">Sign Up</Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block px-4 py-2 rounded-lg hover:bg-muted">
              Home
            </Link>
            <Link href="/shop" className="block px-4 py-2 rounded-lg hover:bg-muted">
              Shop
            </Link>
            <Link href="/about" className="block px-4 py-2 rounded-lg hover:bg-muted">
              About
            </Link>
            <Link href="/contact" className="block px-4 py-2 rounded-lg hover:bg-muted">
              Contact
            </Link>
            {user ? (
              <>
                <Link href="/orders" className="block px-4 py-2 rounded-lg hover:bg-muted">
                  My Orders
                </Link>
                <Link href="/profile" className="block px-4 py-2 rounded-lg hover:bg-muted">
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 rounded-lg hover:bg-destructive/10 text-destructive"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="flex gap-2 px-4 pt-2">
                <Link href="/auth/login" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/sign-up" className="flex-1">
                  <Button className="w-full bg-primary hover:bg-primary/90">Sign Up</Button>
                </Link>
              </div>
            )}
          </nav>
        )}
      </div>
    </header>
  )
}
