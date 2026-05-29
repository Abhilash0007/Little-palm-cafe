'use client';

import { useState } from 'react';
import { Star, ThumbsUp, Flag } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  text: string;
  date: string;
  verified: boolean;
  helpful: number;
  images?: string[];
}

const mockReviews: Review[] = [
  {
    id: '1',
    author: 'Priya Singh',
    rating: 5,
    title: 'Best quality baby products!',
    text: 'Absolutely love the quality of products. My baby is very comfortable with the clothes and toys. Fast delivery as well!',
    date: '2026-05-08',
    verified: true,
    helpful: 24,
  },
  {
    id: '2',
    author: 'Rajesh Kumar',
    rating: 4,
    title: 'Good quality, reasonable price',
    text: 'The products are of good quality and the price is competitive. Packaging could be better but overall satisfied.',
    date: '2026-05-05',
    verified: true,
    helpful: 12,
  },
  {
    id: '3',
    author: 'Aisha Patel',
    rating: 5,
    title: 'Perfect for newborns',
    text: 'Safe, soft, and perfect for my newborn. The feeding bottles are leak-proof and easy to clean. Highly recommended!',
    date: '2026-04-28',
    verified: true,
    helpful: 18,
  },
];

interface ProductReviewsProps {
  productId: string;
  averageRating: number;
  totalReviews: number;
}

export function ProductReviews({ productId, averageRating, totalReviews }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>(mockReviews);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [sortBy, setSortBy] = useState<'recent' | 'helpful' | 'highest' | 'lowest'>('recent');
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    text: '',
    name: '',
  });

  const sortedReviews = [...reviews].sort((a, b) => {
    switch (sortBy) {
      case 'helpful':
        return b.helpful - a.helpful;
      case 'highest':
        return b.rating - a.rating;
      case 'lowest':
        return a.rating - b.rating;
      case 'recent':
      default:
        return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
  });

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.title || !newReview.text) {
      alert('Please fill all fields');
      return;
    }

    const review: Review = {
      id: String(reviews.length + 1),
      author: newReview.name,
      rating: newReview.rating,
      title: newReview.title,
      text: newReview.text,
      date: new Date().toISOString().split('T')[0],
      verified: false,
      helpful: 0,
    };

    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, title: '', text: '', name: '' });
    setShowReviewForm(false);
  };

  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: (reviews.filter(r => r.rating === rating).length / reviews.length) * 100,
  }));

  return (
    <div className="space-y-8">
      {/* Rating Summary */}
      <div className="bg-white rounded-lg border border-border p-8">
        <h2 className="text-2xl font-bold text-foreground mb-6">Customer Reviews</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Rating Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="text-5xl font-bold text-primary">{averageRating}</div>
              <div>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.round(averageRating) ? 'fill-accent text-accent' : 'text-muted-foreground'}
                    />
                  ))}
                </div>
                <p className="text-muted-foreground">{totalReviews} verified reviews</p>
              </div>
            </div>

            {/* Rating Distribution */}
            <div className="space-y-2 mt-6">
              {ratingDistribution.map(dist => (
                <div key={dist.rating} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 min-w-fit">
                    {dist.rating}
                    <Star size={14} className="fill-accent text-accent" />
                  </div>
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent"
                      style={{ width: `${dist.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground min-w-fit">{dist.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Write Review Button */}
          <div className="flex items-center justify-center">
            {!showReviewForm ? (
              <Button
                onClick={() => setShowReviewForm(true)}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg"
              >
                Write a Review
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="bg-white rounded-lg border border-border p-8">
          <h3 className="text-xl font-bold text-foreground mb-6">Share Your Experience</h3>
          <form onSubmit={handleSubmitReview} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Your Name *</label>
              <input
                type="text"
                value={newReview.name}
                onChange={(e) => setNewReview(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Your name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Rating *</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(rating => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => setNewReview(prev => ({ ...prev, rating }))}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      size={32}
                      className={rating <= newReview.rating ? 'fill-accent text-accent' : 'text-muted-foreground'}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Review Title *</label>
              <input
                type="text"
                value={newReview.title}
                onChange={(e) => setNewReview(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., Great quality, highly recommend!"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Your Review *</label>
              <textarea
                value={newReview.text}
                onChange={(e) => setNewReview(prev => ({ ...prev, text: e.target.value }))}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                placeholder="Share your experience with this product..."
                rows={5}
                required
              />
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowReviewForm(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Submit Review
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Sort and Filter */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-foreground">All Reviews</h3>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="px-4 py-2 border border-border rounded-lg bg-background text-foreground"
        >
          <option value="recent">Most Recent</option>
          <option value="helpful">Most Helpful</option>
          <option value="highest">Highest Rated</option>
          <option value="lowest">Lowest Rated</option>
        </select>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {sortedReviews.map(review => (
          <div key={review.id} className="bg-white rounded-lg border border-border p-6">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-foreground">{review.author}</span>
                  {review.verified && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                      ✓ Verified Purchase
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < review.rating ? 'fill-accent text-accent' : 'text-muted-foreground'}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">{review.date}</span>
                </div>
              </div>
            </div>

            <h4 className="font-bold text-foreground mb-2">{review.title}</h4>
            <p className="text-muted-foreground mb-4">{review.text}</p>

            <div className="flex items-center gap-4 pt-4 border-t border-border">
              <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition">
                <ThumbsUp size={16} />
                <span className="text-sm">Helpful ({review.helpful})</span>
              </button>
              <button className="flex items-center gap-2 text-muted-foreground hover:text-destructive transition">
                <Flag size={16} />
                <span className="text-sm">Report</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
