'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Baby, Mail, CheckCircle } from 'lucide-react'

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Card className="border-2 border-primary/20 shadow-lg p-8">
          <div className="text-center space-y-6">
            {/* Success Icon */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="bg-primary/20 p-6 rounded-full">
                  <CheckCircle className="w-12 h-12 text-primary" />
                </div>
              </div>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">Welcome to Baby Needs!</h1>
              <p className="text-muted-foreground">Your account has been created successfully</p>
            </div>

            {/* Email Verification Info */}
            <div className="bg-secondary/10 border border-secondary/30 rounded-lg p-4 text-left space-y-3">
              <div className="flex gap-3 items-start">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-semibold text-foreground text-sm">Verify Your Email</p>
                  <p className="text-xs text-muted-foreground">
                    We&apos;ve sent a verification link to your email. Please check your inbox and click the link to complete your registration.
                  </p>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="space-y-3">
              <p className="font-semibold text-foreground">Next Steps:</p>
              <ol className="text-left space-y-2 text-sm">
                <li className="flex gap-3">
                  <span className="font-bold text-primary">1</span>
                  <span className="text-muted-foreground">Check your email inbox</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">2</span>
                  <span className="text-muted-foreground">Click the verification link</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">3</span>
                  <span className="text-muted-foreground">Sign in with your credentials</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">4</span>
                  <span className="text-muted-foreground">Start shopping!</span>
                </li>
              </ol>
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-4">
              <Link href="/auth/login" className="block">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-lg text-base">
                  Go to Sign In
                </Button>
              </Link>
              <Link href="/" className="block">
                <Button
                  variant="outline"
                  className="w-full border-2 border-primary/20 hover:bg-primary/5 font-semibold py-6 rounded-lg text-base"
                >
                  Continue Shopping
                </Button>
              </Link>
            </div>

            {/* Help Text */}
            <p className="text-xs text-muted-foreground">
              Didn&apos;t receive the email?{' '}
              <button className="text-primary hover:underline font-semibold">
                Resend verification
              </button>
            </p>
          </div>
        </Card>

        {/* Info Cards */}
        <div className="mt-8 grid grid-cols-2 gap-3">
          <div className="p-4 bg-card rounded-lg border border-border text-center">
            <div className="text-3xl mb-2">👶</div>
            <p className="text-xs font-medium text-foreground">Best for Babies</p>
          </div>
          <div className="p-4 bg-card rounded-lg border border-border text-center">
            <div className="text-3xl mb-2">🚀</div>
            <p className="text-xs font-medium text-foreground">Fast Shipping</p>
          </div>
          <div className="p-4 bg-card rounded-lg border border-border text-center">
            <div className="text-3xl mb-2">💯</div>
            <p className="text-xs font-medium text-foreground">Quality Assured</p>
          </div>
          <div className="p-4 bg-card rounded-lg border border-border text-center">
            <div className="text-3xl mb-2">🤝</div>
            <p className="text-xs font-medium text-foreground">Support 24/7</p>
          </div>
        </div>
      </div>
    </div>
  )
}
