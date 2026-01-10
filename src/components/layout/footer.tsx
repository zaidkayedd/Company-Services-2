import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, ArrowRight, Sparkles } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t bg-gradient-to-b from-muted/30 to-muted/40 relative overflow-hidden">
      {/* Glow Effects with accent2 */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 via-accent2/30 to-transparent"></div>
      <div className="absolute top-10 left-10 w-64 h-64 bg-gradient-to-br from-primary/10 to-accent2/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-gradient-to-bl from-accent2/5 to-primary/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent2 shadow-lg shadow-primary/30">
                <span className="text-xl font-bold text-primary-foreground">C</span>
              </div>
              <span className="text-xl font-semibold">Company</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Building innovative solutions that transform businesses and exceed expectations.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-accent2/10 hover:text-accent2 transition-all duration-300 hover:scale-110">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-accent2/10 hover:text-accent2 transition-all duration-300 hover:scale-110">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-accent2/10 hover:text-accent2 transition-all duration-300 hover:scale-110">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-accent2/10 hover:text-accent2 transition-all duration-300 hover:scale-110">
                <Instagram className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links - No Blog */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/services', label: 'Our Services' },
                { href: '/team', label: 'Meet Team' },
                { href: '/contact', label: 'Contact' },
              ].map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-muted-foreground hover:text-primary transition-all duration-300 inline-flex items-center gap-2 group ${
                      index % 2 === 1 ? 'hover:text-accent2' : ''
                    }`}
                  >
                    <span className={`w-1 h-1 rounded-full bg-primary/30 group-hover:bg-primary transition-colors duration-300 ${
                      index % 2 === 1 ? 'group-hover:bg-accent2' : ''
                    }`}></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                { name: 'Web Development', accent: false },
                { name: 'Mobile Applications', accent: true },
                { name: 'Cloud Solutions', accent: false },
                { name: 'UI/UX Design', accent: true },
                { name: 'Digital Marketing', accent: false },
              ].map((service, index) => (
                <li key={index} className={`hover:text-primary transition-colors duration-300 cursor-default ${
                  service.accent ? 'hover:text-accent2' : ''
                }`}>
                  {service.name}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent2" />
              <h3 className="text-sm font-semibold">Stay Updated</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Subscribe to our newsletter for the latest updates.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 border-primary/20 focus:border-primary/50 focus:ring-accent2/20 transition-all duration-300"
              />
              <Button size="icon" className="shadow-lg shadow-accent2/25 hover:shadow-accent2/40 transition-all hover:scale-105 bg-gradient-to-r from-primary to-accent2">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent2 transition-colors duration-300">
                <Mail className="h-4 w-4" />
                <span>hello@company.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
                <MapPin className="h-4 w-4" />
                <span>123 Business Ave, City, Country</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-primary/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 relative">
          {/* Glow line above */}
          <div className="absolute -top-px left-1/2 transform -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-accent2/50 via-primary/50 to-transparent"></div>

          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()}. Developed by Artl Studio, LLC
          </p>
          <div className="flex gap-6 text-sm">
            {[
              { href: '/privacy', label: 'Privacy Policy' },
              { href: '/terms', label: 'Terms of Service' },
              { href: '/cookies', label: 'Cookie Policy' },
            ].map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-muted-foreground hover:text-primary transition-all duration-300 relative group ${
                  index % 2 === 1 ? 'hover:text-accent2' : ''
                }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-0 w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 transition-all duration-300 ${
                  index % 2 === 1 ? 'via-accent2/50' : ''
                }`}></span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
