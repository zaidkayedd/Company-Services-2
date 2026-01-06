'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Menu, X, Sparkles } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/team', label: 'Team' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 shadow-lg shadow-primary/5">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent2 shadow-lg shadow-primary/30 group-hover:shadow-accent2/50 transition-all duration-300 group-hover:scale-110">
            <span className="text-xl font-bold text-primary-foreground">C</span>
          </div>
          <span className="text-xl font-semibold group-hover:text-accent2 transition-colors duration-300">Company</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:items-center md:gap-6">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-all duration-300 relative px-2 py-1 hover:text-primary ${
                pathname === link.href
                  ? 'text-foreground'
                  : 'text-muted-foreground'
              }`}
            >
              {link.label}
              {pathname === link.href && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary via-accent2/70 to-primary rounded-full shadow-lg shadow-primary/50"></span>
              )}
            </Link>
          ))}
          <Button asChild className="shadow-lg shadow-primary/25 hover:shadow-accent2/40 transition-all hover:-translate-y-0.5 hover:scale-105 bg-gradient-to-r from-primary to-accent2">
            <Link href="/contact" className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              Get Started
            </Link>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="hover:bg-primary/10">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <nav className="flex flex-col gap-4 mt-8">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-medium transition-all duration-300 relative px-2 py-2 hover:text-primary hover:bg-primary/5 rounded-lg ${
                    pathname === link.href
                      ? 'text-foreground bg-primary/10'
                      : 'text-muted-foreground'
                  }`}
                >
                  {link.label}
                  {pathname === link.href && (
                    <span className="absolute bottom-0 left-2 w-8 h-0.5 bg-gradient-to-r from-primary to-accent2/50 rounded-full shadow-lg shadow-primary/50"></span>
                  )}
                </Link>
              ))}
              <Button asChild className="w-full mt-4 shadow-lg shadow-primary/25 bg-gradient-to-r from-primary to-accent2">
                <Link href="/contact" onClick={() => setIsOpen(false)} className="flex items-center gap-2 justify-center">
                  <Sparkles className="h-4 w-4" />
                  Get Started
                </Link>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
