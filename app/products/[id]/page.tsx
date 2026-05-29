'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ProductReviews } from '@/components/product-reviews';
import { useCartStore } from '@/lib/store';
import { Star, ShoppingCart, Heart, Share2, ChevronLeft } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  discounted_price?: number;
  image_url: string;
  rating: string;
  total_reviews: number;
  description: string;
  quantity_in_stock: number;
  category_name: string;
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart } = useCartStore();
  const [id, setId] = useState<string>('');

  useEffect(() => {
    params.then(p => setId(p.id));
  }, [params]);

  useEffect(() => {
    if (!id) return;
    
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data);
        }
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <p className="text-xl text-muted-foreground mb-4">Product not found</p>
        <Button asChild>
          <Link href="/shop">Back to Shop</Link>
        </Button>
      </div>
    );
  }

  const discountPercent = product.discounted_price
    ? Math.round(((product.price - product.discounted_price) / product.price) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.discounted_price || product.price,
      image: product.image_url,
      quantity,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link href="/shop" className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium">
          <ChevronLeft size={20} />
          Back to Shop
        </Link>
      </div>

      {/* Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="flex items-center justify-center bg-white rounded-lg border border-border p-8">
            <div className="relative w-full h-96">
              <Image
                src={product.image_url}
                alt={product.name}
                fill
                className="object-contain"
                onLoad={() => setImageLoaded(true)}
                priority
              />
              {discountPercent > 0 && (
                <div className="absolute top-4 right-4 bg-destructive text-destructive-foreground px-3 py-1 rounded-full font-bold">
                  -{discountPercent}%
                </div>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold mb-4">
                {product.category_name}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < Math.floor(parseFloat(product.rating)) ? 'fill-accent text-accent' : 'text-muted-foreground'}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.total_reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl font-bold text-primary">
                  ₹{product.discounted_price || product.price}
                </span>
                {product.discounted_price && (
                  <span className="text-xl text-muted-foreground line-through">
                    ₹{product.price}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-lg mb-8">{product.description}</p>

              {/* Availability */}
              <div className="mb-8">
                {product.quantity_in_stock > 0 ? (
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-green-700 font-semibold">In Stock ({product.quantity_in_stock} available)</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-destructive rounded-full"></div>
                    <span className="text-destructive font-semibold">Out of Stock</span>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-foreground hover:bg-muted"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 text-center border-x border-border bg-background"
                    min="1"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-foreground hover:bg-muted"
                  >
                    +
                  </button>
                </div>
              </div>

              <Button
                onClick={handleAddToCart}
                disabled={product.quantity_in_stock === 0}
                size="lg"
                className="w-full text-lg"
              >
                <ShoppingCart className="mr-2" size={20} />
                Add to Cart
              </Button>

              <div className="flex gap-4">
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                >
                  <Heart size={20} className={isWishlisted ? 'fill-current' : ''} />
                </Button>
                <Button variant="outline" size="lg" className="flex-1">
                  <Share2 size={20} />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Product Info Tabs */}
        <div className="mt-16 space-y-8">
          <div className="bg-white rounded-lg border border-border p-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-3">About this product</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {product.description} This premium baby product is designed with safety and comfort in mind. 
                  Made from high-quality, non-toxic materials that are safe for your baby&apos;s delicate skin. 
                  Perfect for newborns and infants, this product has been rigorously tested to meet international safety standards.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-3">Specifications</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex justify-between">
                    <span>Category:</span>
                    <span className="font-semibold text-foreground">{product.category_name}</span>
                  </li>
                  <li className="flex justify-between">
                    <span>In Stock:</span>
                    <span className="font-semibold text-foreground">{product.quantity_in_stock} units</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Rating:</span>
                    <span className="font-semibold text-foreground">{product.rating}/5</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-3">Shipping & Returns</h3>
                <p className="text-muted-foreground mb-2">✓ Free shipping on orders above ₹500</p>
                <p className="text-muted-foreground mb-2">✓ Easy returns within 30 days</p>
                <p className="text-muted-foreground">✓ 100% authentic products guaranteed</p>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <ProductReviews 
            productId={product.id}
            averageRating={parseFloat(product.rating)}
            totalReviews={product.total_reviews}
          />
        </div>
      </div>
    </div>
  );
}
