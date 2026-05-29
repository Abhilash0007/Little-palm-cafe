'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/lib/store'
import Link from 'next/link'
import { Trash2, ArrowLeft, ShoppingCart } from 'lucide-react'

export default function CartPage() {
  const router = useRouter()
  const { items, removeItem, updateQuantity, getTotal } = useCartStore()

  const subtotal = getTotal()
  const shipping = items.length > 0 ? 99 : 0
  const tax = Math.round(subtotal * 0.05)
  const total = subtotal + shipping + tax

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-[#fffaf5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="text-center space-y-6">
            <ShoppingCart className="w-16 h-16 mx-auto text-muted-foreground" />
            <h1 className="text-3xl font-bold text-foreground">Your Cart is Empty</h1>
            <p className="text-muted-foreground">Let&apos;s add some delicious Little Palm Cafe favorites!</p>
            <Link href="/food">
              <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6">
                Browse Menu
              </Button>
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#fffaf5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-primary hover:text-primary/80 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Menu
          </button>
          <h1 className="text-3xl font-bold text-foreground">Your Order</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-3">
            {items.map((item) => (
              <div key={item.productId} className="bg-card border border-border rounded-2xl p-4 flex flex-col sm:flex-row gap-4 shadow-sm">
                <img
                  src={item.image}
                  alt={item.productName}
                  className="w-full sm:w-24 h-40 sm:h-24 object-cover rounded-xl flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-foreground truncate">{item.productName}</h3>
                      <p className="text-sm text-muted-foreground mt-1">₹{item.price}</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId)}
                      className="text-destructive hover:text-destructive/80 flex-shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-2 border border-border rounded-lg self-start">
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, Math.max(1, item.quantity - 1))
                        }
                        className="px-3 py-1 hover:bg-muted rounded-l-lg"
                      >
                        −
                      </button>
                      <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="px-3 py-1 hover:bg-muted rounded-r-lg"
                      >
                        +
                      </button>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="font-bold text-foreground">₹{item.price * item.quantity}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-card border border-border rounded-2xl p-6 h-fit lg:sticky lg:top-6 shadow-sm">
            <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal ({items.length} items)</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>₹{shipping}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Tax (5%)</span>
                <span>₹{tax}</span>
              </div>
              <div className="border-t border-border pt-4 flex justify-between font-bold text-foreground text-lg">
                <span>Total</span>
                <span className="text-primary">₹{total}</span>
              </div>
            </div>

            <Link href="/checkout" className="block mb-3">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 rounded-lg text-base font-semibold">
                Proceed to Checkout
              </Button>
            </Link>

            <Link href="/food">
              <Button
                variant="outline"
                className="w-full border-primary/20 hover:bg-primary/5"
              >
                Browse Menu
              </Button>
            </Link>

            {/* Security Info */}
            <div className="mt-6 p-4 bg-primary/10 border border-primary/20 rounded-lg text-sm">
              <p className="text-foreground">🛡️ <strong>Secure Checkout</strong></p>
              <p className="text-muted-foreground text-xs mt-2">Your payment information is secure and encrypted.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
