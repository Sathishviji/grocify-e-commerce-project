"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import { useCart } from "@/hooks/use-cart"
import { useRouter } from "next/navigation"
import { logout } from "@/lib/auth"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { isAuth, loading } = useAuth()
  const { count: cartCount } = useCart()
  const router = useRouter()

  const handleLogout = async () => {
    logout()
    await fetch("/api/auth/logout", { method: "POST" })
    router.push("/")
    setIsOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">G</span>
            </div>
            <span className="font-bold text-xl text-foreground hidden sm:inline">Grocify</span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <span className="absolute right-3 top-2.5 text-muted-foreground">🔍</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/products" className="text-foreground hover:text-primary transition">
              Products
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition">
              About
            </Link>

            {!loading && (
              <>
                {isAuth ? (
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    size="sm"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
                  >
                    Logout
                  </Button>
                ) : (
                  <Link href="/login" className="text-foreground hover:text-primary transition">
                    Login
                  </Link>
                )}
              </>
            )}

            <Link href="/cart" className="relative">
              <Button variant="outline" size="icon">
                <span className="text-lg">🛒</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            <span className="text-2xl">{isOpen ? "✕" : "☰"}</span>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <div className="py-2 space-y-2">
              <Link href="/products" className="block px-4 py-2 text-foreground hover:bg-secondary rounded">
                Products
              </Link>
              <Link href="/about" className="block px-4 py-2 text-foreground hover:bg-secondary rounded">
                About
              </Link>

              {!loading && (
                <>
                  {isAuth ? (
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded"
                    >
                      Logout
                    </button>
                  ) : (
                    <Link href="/login" className="block px-4 py-2 text-foreground hover:bg-secondary rounded">
                      Login
                    </Link>
                  )}
                </>
              )}

              <Link href="/cart" className="block px-4 py-2 text-foreground hover:bg-secondary rounded">
                Cart ({cartCount})
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
