import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Heart, Shield, Truck, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h1 className="text-5xl font-bold mb-4">About Little Palm Cafe</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            We serve fresh comfort food with quick delivery, bold flavors, and easy ordering for every craving.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Our Story */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                Little Palm Cafe started with a simple goal: to bring favorite comfort food closer to every doorstep with fast, reliable delivery.
                We know cravings come fast, so we built a menu that feels easy, flavorful, and ready when you are.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                Every dish is crafted around fresh ingredients, quick prep, and familiar favorites like burgers, fries, shakes, chat, and pizza.
                Our kitchen and delivery team work together to keep service smooth from order to doorstep.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We believe great food should feel effortless, and every order should arrive with the same care and warmth as a home-cooked meal.
                Since launch, we&apos;ve served thousands of happy cravings and continue to grow our menu every day.
              </p>
            </div>
            <div className="bg-white rounded-lg border border-border p-8">
              <h3 className="text-2xl font-bold text-foreground mb-6">Our Values</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex-shrink-0 flex items-center justify-center text-white text-sm font-bold">✓</div>
                  <div>
                    <h4 className="font-bold text-foreground">Quality First</h4>
                    <p className="text-muted-foreground text-sm">Only the best products make it to our platform</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex-shrink-0 flex items-center justify-center text-white text-sm font-bold">✓</div>
                  <div>
                    <h4 className="font-bold text-foreground">Trust & Safety</h4>
                    <p className="text-muted-foreground text-sm">Your baby&apos;s safety is our top priority</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex-shrink-0 flex items-center justify-center text-white text-sm font-bold">✓</div>
                  <div>
                    <h4 className="font-bold text-foreground">Community First</h4>
                    <p className="text-muted-foreground text-sm">We listen to our parents and continuously improve</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex-shrink-0 flex items-center justify-center text-white text-sm font-bold">✓</div>
                  <div>
                    <h4 className="font-bold text-foreground">Affordability</h4>
                    <p className="text-muted-foreground text-sm">Quality shouldn&apos;t come at a premium price</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Why Choose Baby Needs?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Heart,
                title: 'Curated Selection',
                description: 'Hand-picked products trusted by parents and experts'
              },
              {
                icon: Shield,
                title: 'Safety Assured',
                description: 'All products meet international safety standards'
              },
              {
                icon: Truck,
                title: 'Fast Delivery',
                description: 'Quick and reliable delivery to your doorstep'
              },
              {
                icon: Users,
                title: 'Expert Support',
                description: 'Helpful parent and expert support team'
              }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-lg border border-border p-6 text-center hover:shadow-lg transition-shadow">
                <item.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-border p-12 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Happy Parents', value: '50,000+' },
              { label: 'Premium Products', value: '10,000+' },
              { label: 'Categories', value: '50+' },
              { label: 'Cities Served', value: '500+' }
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-4xl font-bold text-primary mb-2">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Team</h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            Baby Needs is powered by a passionate team of parents, educators, and product experts 
            who are dedicated to making parenthood easier and more enjoyable.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Johnson', role: 'Founder & CEO', bio: 'Mom of 2, baby products expert' },
              { name: 'Priya Sharma', role: 'Head of Quality', bio: 'Child safety specialist with 10+ years experience' },
              { name: 'Rahul Patel', role: 'Head of Operations', bio: 'Supply chain and logistics expert' }
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-lg border border-border p-6 text-center">
                <div className="w-20 h-20 bg-primary/20 rounded-full mx-auto mb-4"></div>
                <h3 className="font-bold text-foreground text-lg mb-1">{member.name}</h3>
                <p className="text-primary font-semibold text-sm mb-2">{member.role}</p>
                <p className="text-muted-foreground text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white rounded-lg border border-border p-12 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Shop?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Explore our complete collection of premium baby products and find everything you need for your little one.
          </p>
          <Button asChild size="lg">
            <Link href="/shop">Start Shopping</Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
