'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/lib/store'
import { Star, ShoppingCart, Heart } from 'lucide-react'

interface ProductCardProps {
  product: {
    id: string
    name: string
    description: string
    price: number
    discounted_price?: number
    image_url: string
    rating: string
    total_reviews: number
    quantity_in_stock?: number
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const { addItem } = useCartStore()

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      productId: product.id,
      productName: product.name,
      price: product.discounted_price || product.price,
      quantity: 1,
      image: product.image_url,
    })
  }

  const rating = parseFloat(product.rating)
  const inStock = (product.quantity_in_stock || 0) > 0
  const discountPercent = product.discounted_price
    ? Math.round(((product.price - product.discounted_price) / product.price) * 100)
    : 0

  return (
    <div className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-md transition-all duration-200 flex flex-col h-full">
      {/* Image Container */}
      <Link href={`/products/${product.id}`} className="relative overflow-hidden bg-muted h-40 sm:h-48">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        {discountPercent > 0 && (
          <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-bold">
            -{discountPercent}%
          </div>
        )}
        {!inStock && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <span className="text-white font-semibold">Out of Stock</span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-3 flex flex-col flex-grow">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-foreground hover:text-primary line-clamp-2 mb-1 text-sm">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(rating)
                    ? 'fill-primary text-primary'
                    : 'text-muted-foreground'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">({product.total_reviews})</span>
        </div>

        {/* Price */}
        <div className="mb-3 flex items-baseline gap-2">
          <span className="text-lg font-bold text-primary">₹{product.discounted_price || product.price}</span>
          {product.discounted_price && (
            <span className="text-xs text-muted-foreground line-through">₹{product.price}</span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-auto">
          <Button
            onClick={handleAddToCart}
            disabled={!inStock}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground gap-2 h-10 text-sm rounded"
            size="sm"
          >
            <ShoppingCart className="w-4 h-4" />
            Add
          </Button>
          <Button
            onClick={() => setIsWishlisted(!isWishlisted)}
            variant="outline"
            size="sm"
            className="border-border hover:bg-muted h-10 rounded"
          >
            <Heart
              className={`w-4 h-4 ${isWishlisted ? 'fill-destructive text-destructive' : ''}`}
            />
          </Button>
        </div>
      </div>
    </div>
  )
}
