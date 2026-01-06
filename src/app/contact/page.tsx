'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Mail, Phone, MapPin, Clock, Send, Sparkles } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20 py-20 md:py-28">
        {/* Glow Orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent2/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center rounded-full border bg-gradient-to-r from-primary/10 to-accent2/10 px-4 py-1.5 text-sm mb-6">
              <Sparkles className="h-4 w-4 text-accent2 mr-2" />
              <span className="bg-gradient-to-r from-primary to-accent2 bg-clip-text text-transparent font-medium">Contact Us</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
              Let's Start a
              <span className="bg-gradient-to-r from-primary to-accent2 bg-clip-text text-transparent">Conversation</span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl mb-8 max-w-2xl mx-auto">
              Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section - Reorganized with Aligned Content */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            
            {/* Contact Info Boxes - Horizontal Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {/* Email Card */}
              <Card className="border-2 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all">
                <CardHeader className="text-center">
                  <Mail className="h-5 w-5 text-primary mx-auto mb-3" />
                  <CardTitle className="text-base">Email Us</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <p className="text-muted-foreground">For general inquiries:</p>
                    <a href="mailto:hello@company.com" className="text-primary hover:underline hover:text-accent2 transition-colors block text-left">
                      hello@company.com
                    </a>
                    <p className="text-muted-foreground mt-3">For support:</p>
                    <a href="mailto:support@company.com" className="text-accent2 hover:underline transition-colors block text-left">
                      support@company.com
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Phone Card */}
              <Card className="border-2 hover:border-accent2/50 hover:shadow-lg hover:shadow-accent2/20 transition-all">
                <CardHeader className="text-center">
                  <Phone className="h-5 w-5 text-accent2 mx-auto mb-3" />
                  <CardTitle className="text-base">Call Us</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <p className="text-muted-foreground">Main line:</p>
                    <a href="tel:+15551234567" className="text-primary hover:underline transition-colors block text-left">
                      +1 (555) 123-4567
                    </a>
                    <p className="text-muted-foreground mt-3">Support line:</p>
                    <a href="tel:+15559876543" className="text-accent2 hover:underline transition-colors block text-left">
                      +1 (555) 987-6543
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Visit Card */}
              <Card className="border-2 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all">
                <CardHeader className="text-center">
                  <MapPin className="h-5 w-5 text-primary mx-auto mb-3" />
                  <CardTitle className="text-base">Visit Us</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm text-left">
                    <span>123 Business Avenue</span><br />
                    <span>Suite 456</span><br />
                    <span>City, State 12345</span><br />
                    <span>Country</span>
                  </p>
                </CardContent>
              </Card>

              {/* Business Hours Card */}
              <Card className="border-2 hover:border-accent2/50 hover:shadow-lg hover:shadow-accent2/20 transition-all">
                <CardHeader className="text-center">
                  <Clock className="h-5 w-5 text-accent2 mx-auto mb-3" />
                  <CardTitle className="text-base">Business Hours</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monday - Friday</span>
                      <span className="text-primary font-medium text-left">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Saturday</span>
                      <span className="text-accent2 font-medium text-left">10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sunday</span>
                      <span className="text-primary font-medium text-left">Closed</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form - Full Width Below Contact Info */}
            <div className="mt-8">
              <Card className="border-2 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all">
                <CardHeader>
                  <CardTitle>Send Us a Message</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll get back to you within 24 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={handleChange}
                          className="border-primary/20 focus:border-primary/50 focus:ring-primary/20 transition-all"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="border-primary/20 focus:border-primary/50 focus:ring-primary/20 transition-all"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        name="subject"
                        placeholder="How can we help?"
                        value={formData.subject}
                        onChange={handleChange}
                        className="border-primary/20 focus:border-primary/50 focus:ring-primary/20 transition-all"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your project or inquiry..."
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className="border-primary/20 focus:border-primary/50 focus:ring-primary/20 transition-all"
                        required
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-primary to-accent2 shadow-lg shadow-primary/25 hover:shadow-accent2/40 transition-all hover:-translate-y-0.5 hover:scale-105">
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section - Below Form */}
      <section className="bg-gradient-to-br from-muted/30 via-muted/20 to-muted/30 py-20 md:py-28">
        {/* Decorative Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-primary/10 to-accent2/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-bl from-accent2/5 to-primary/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4">
              {[
                {
                  q: 'How quickly can you respond to my inquiry?',
                  a: 'We typically respond to all inquiries within 24 hours. For urgent matters, please call us directly.',
                },
                {
                  q: 'Do you offer free consultations?',
                  a: 'Yes! We offer a complimentary 30-minute consultation to discuss your project needs and how we can help.',
                },
                {
                  q: 'What industries do you work with?',
                  a: 'We work with businesses across various industries including technology, healthcare, finance, retail, and more.',
                },
                {
                  q: 'What payment methods do you accept?',
                  a: 'We accept all major credit cards, PayPal, and bank transfers for larger projects.',
                },
              ].map((faq, index) => (
                <Card key={index} className={`border-2 hover:border-primary/50 transition-all hover:shadow-lg ${
                  index % 2 === 1 ? 'hover:shadow-accent2/20' : ''
                }`}>
                  <CardHeader>
                    <CardTitle className="text-base">{faq.q}</CardTitle>
                    <CardDescription className="text-sm">{faq.a}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Still Have Questions Section - Centered at Bottom */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <Card className="border-2 bg-gradient-to-br from-primary via-accent2 to-primary text-primary-foreground overflow-hidden">
            <CardContent className="p-12 md:p-16 text-center">
              <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
              <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
                Feel free to reach out to us directly! We're here to help with any inquiries.
              </p>
              <Button size="lg" variant="secondary" className="bg-accent2 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1" asChild>
                <Link href="mailto:hello@company.com">
                  <Send className="mr-2 h-4 w-4" />
                  Contact Us Directly
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  )
}
