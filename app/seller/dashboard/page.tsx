'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  BarChart3,
  TrendingUp,
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  Edit,
  Trash2,
  Plus,
  Eye,
  EyeOff,
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  sales: number;
  rating: number;
  status: 'active' | 'inactive';
}

interface DashboardStats {
  totalSales: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  revenue: number;
  avgRating: number;
}

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Baby Bottles Set',
    price: 1299,
    stock: 45,
    sales: 234,
    rating: 4.8,
    status: 'active',
  },
  {
    id: '2',
    name: 'Organic Cotton Baby Clothes',
    price: 599,
    stock: 120,
    sales: 456,
    rating: 4.6,
    status: 'active',
  },
  {
    id: '3',
    name: 'Baby Safety Gate',
    price: 2499,
    stock: 12,
    sales: 45,
    rating: 4.9,
    status: 'active',
  },
  {
    id: '4',
    name: 'Crib Bedding Set',
    price: 1899,
    stock: 0,
    sales: 178,
    rating: 4.7,
    status: 'inactive',
  },
];

const mockStats: DashboardStats = {
  totalSales: 913,
  totalOrders: 156,
  totalProducts: 24,
  totalCustomers: 342,
  revenue: 1245000,
  avgRating: 4.75,
};

export default function SellerDashboard() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleProductStatus = (id: string) => {
    setProducts(products.map(p =>
      p.id === id ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p
    ));
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Seller Dashboard</h1>
              <p className="text-muted-foreground">Manage your products and sales</p>
            </div>
            <Link href="/seller/products/new">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                <Plus size={20} />
                Add Product
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {[
            {
              icon: DollarSign,
              label: 'Total Revenue',
              value: `₹${(mockStats.revenue / 100000).toFixed(1)}L`,
              change: '+12.5%',
              color: 'text-green-600',
            },
            {
              icon: ShoppingCart,
              label: 'Total Orders',
              value: mockStats.totalOrders,
              change: '+8 today',
              color: 'text-blue-600',
            },
            {
              icon: Package,
              label: 'Products Listed',
              value: mockStats.totalProducts,
              change: '2 pending',
              color: 'text-orange-600',
            },
            {
              icon: TrendingUp,
              label: 'Total Sales',
              value: mockStats.totalSales,
              change: '+5.2% this month',
              color: 'text-purple-600',
            },
            {
              icon: Users,
              label: 'Customers',
              value: mockStats.totalCustomers,
              change: '+24 this week',
              color: 'text-pink-600',
            },
            {
              icon: BarChart3,
              label: 'Avg Rating',
              value: mockStats.avgRating,
              change: '⭐ Excellent',
              color: 'text-yellow-600',
            },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-lg border border-border p-6">
              <div className="flex items-start justify-between mb-4">
                <stat.icon className={`${stat.color}`} size={24} />
                <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded">
                  {stat.change}
                </span>
              </div>
              <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Products Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Products List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-lg border border-border p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">Your Products</h2>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Product</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Price</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Stock</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Sales</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Rating</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map(product => (
                      <tr
                        key={product.id}
                        onClick={() => setSelectedProduct(product)}
                        className="border-b border-border hover:bg-muted/30 cursor-pointer transition"
                      >
                        <td className="py-3 px-4 text-foreground font-semibold">{product.name}</td>
                        <td className="py-3 px-4 text-foreground">₹{product.price}</td>
                        <td className="py-3 px-4">
                          <span className={product.stock === 0 ? 'text-destructive font-bold' : 'text-foreground'}>
                            {product.stock}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-foreground">{product.sales}</td>
                        <td className="py-3 px-4 text-foreground">⭐ {product.rating}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            product.status === 'active'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {product.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleProductStatus(product.id);
                              }}
                              className="p-1 hover:bg-muted rounded transition"
                              title={product.status === 'active' ? 'Hide' : 'Show'}
                            >
                              {product.status === 'active' ? (
                                <Eye size={18} className="text-primary" />
                              ) : (
                                <EyeOff size={18} className="text-muted-foreground" />
                              )}
                            </button>
                            <Link href={`/seller/products/${product.id}/edit`}>
                              <button
                                className="p-1 hover:bg-muted rounded transition"
                                title="Edit"
                              >
                                <Edit size={18} className="text-blue-600" />
                              </button>
                            </Link>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (confirm('Delete this product?')) {
                                  deleteProduct(product.id);
                                }
                              }}
                              className="p-1 hover:bg-muted rounded transition"
                              title="Delete"
                            >
                              <Trash2 size={18} className="text-destructive" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div>
            {selectedProduct ? (
              <div className="bg-white rounded-lg border border-border p-6 sticky top-24">
                <h3 className="text-lg font-bold text-foreground mb-4">{selectedProduct.name}</h3>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Price</p>
                    <p className="text-2xl font-bold text-primary">₹{selectedProduct.price}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Stock</p>
                      <p className={`text-lg font-bold ${selectedProduct.stock === 0 ? 'text-destructive' : 'text-foreground'}`}>
                        {selectedProduct.stock}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Sales</p>
                      <p className="text-lg font-bold text-foreground">{selectedProduct.sales}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Rating</p>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-foreground">⭐ {selectedProduct.rating}</span>
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Excellent</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Status</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                      selectedProduct.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {selectedProduct.status}
                    </span>
                  </div>

                  <div className="pt-4 space-y-2">
                    <Link href={`/seller/products/${selectedProduct.id}/edit`} className="block">
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                        <Edit size={18} />
                        Edit Product
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      onClick={() => toggleProductStatus(selectedProduct.id)}
                      className="w-full"
                    >
                      {selectedProduct.status === 'active' ? 'Deactivate' : 'Activate'}
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-muted rounded-lg border border-border p-6 text-center sticky top-24">
                <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Select a product to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
