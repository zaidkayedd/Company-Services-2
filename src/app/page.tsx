'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, CheckCircle2, Users, TrendingUp, Award, Zap, Shield, Sparkles, Hexagon, Layers, Rocket } from 'lucide-react'

export default function Home() {
  const features = [
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Lightning Fast',
      description: 'Optimized performance that delivers results in seconds, not minutes.',
    },
    {
      icon: <Shield className="h-8 w-8 text-accent2" />,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with 99.9% uptime guarantee.',
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Team Collaboration',
      description: 'Seamless collaboration tools for modern distributed teams.',
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-accent2" />,
      title: 'Growth Focused',
      description: 'Scalable solutions that grow with your business needs.',
    },
  ]

  const benefits = [
    'No setup required',
    '24/7 customer support',
    'Free updates forever',
    'Cancel anytime',
    '14-day free trial',
    'No credit card needed',
  ]

  const stats = [
    { label: 'Happy Clients', value: 500, suffix: '+' },
    { label: 'Projects Completed', value: 1000, suffix: '+' },
    { label: 'Team Members', value: 50, suffix: '+' },
    { label: 'Years Experience', value: 10, suffix: '+' },
  ]

  const [animatedStats, setAnimatedStats] = useState(stats.map(() => 0))
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            stats.forEach((stat, index) => {
              animateValue(index, 0, stat.value, 2000)
            })
          }
        })
      },
      { threshold: 0.5 }
    )

    if (statsRef.current) {
      observer.observe(statsRef.current)
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current)
      }
    }
  }, [])

  const animateValue = (index: number, start: number, end: number, duration: number) => {
    let startTimestamp: number | null = null
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / duration, 1)
      setAnimatedStats((prev) => {
        const newStats = [...prev]
        newStats[index] = Math.floor(progress * (end - start) + start)
        return newStats
      })
      if (progress < 1) {
        window.requestAnimationFrame(step)
      } else {
        setAnimatedStats((prev) => {
          const newStats = [...prev]
          newStats[index] = end
          return newStats
        })
      }
    }
    window.requestAnimationFrame(step)
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section - Enhanced with dual-color glows */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20 py-20 md:py-32">
        {/* Animated Glow Orbs with both colors */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent2/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-primary/5 via-accent2/10 to-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center rounded-full border-2 bg-gradient-to-r from-primary/10 via-accent2/10 to-primary/10 px-4 py-1.5 text-sm mb-6 shadow-lg shadow-accent2/30">
              <Sparkles className="h-4 w-4 text-accent2 mr-2" />
              <span className="bg-gradient-to-r from-primary to-accent2 bg-clip-text text-transparent font-medium">✨ Trusted by 500+ companies</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mb-6 relative">
              <span className="bg-gradient-to-r from-foreground via-foreground to-foreground bg-clip-text text-transparent">
                Build Your Future
              </span>
              <span className="bg-gradient-to-r from-primary via-accent2 to-primary bg-clip-text text-transparent relative inline-block">
                {' '}With Us
                <span className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent2/70 to-primary rounded-full shadow-lg shadow-primary/50"></span>
              </span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
              We create innovative digital solutions that transform businesses and exceed expectations. Join thousands of satisfied clients worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent2 shadow-lg shadow-primary/25 hover:shadow-accent2/40 transition-all hover:-translate-y-1 hover:scale-105" asChild>
                <Link href="/contact">
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-accent2/50 text-accent2 hover:bg-accent2/5 hover:border-accent2 transition-all" asChild>
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Enhanced with dual-color glows */}
      <section ref={statsRef} className="relative border-y bg-gradient-to-r from-primary/5 via-accent2/10 to-primary/5 py-16 overflow-hidden">
        {/* Glow Effects with both colors */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-accent2/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-gradient-to-br from-accent2/5 to-primary/5 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className={`text-4xl md:text-5xl font-bold mb-2 relative inline-block ${
                  index % 2 === 0 ? 'text-primary' : 'text-accent2'
                }`}>
                  {animatedStats[index]}{stat.suffix}
                  <span className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 group-hover:w-12 h-1 rounded-full transition-all duration-500 ${
                    index % 2 === 0 ? 'bg-primary/60' : 'bg-accent2/60'
                  }`}></span>
                </div>
                <div className={`text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300 ${
                  index % 2 === 1 ? 'group-hover:text-accent2' : ''
                }`}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Enhanced with accent2 */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        {/* Background Glow - larger and more vibrant */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary/5 via-accent2/10 to-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-accent2/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
              Why Choose Us
            </h2>
            <div className="inline-flex items-center gap-2">
              <Hexagon className="h-5 w-5 text-primary" />
              <Layers className="h-5 w-5 text-accent2" />
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine cutting-edge technology with proven methodologies to deliver exceptional results.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Card key={index} className={`border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 group ${
                index % 2 === 1 ? 'hover:shadow-accent2/30' : ''
              }`}>
                <CardHeader>
                  <div className={`mb-4 p-3 rounded-xl inline-block group-hover:scale-110 transform transition-colors duration-300 ${
                    index % 2 === 1 ? 'bg-accent2/10' : 'bg-primary/10'
                  } group-hover:${index % 2 === 1 ? 'bg-accent2/20' : 'bg-primary/20'}`}>
                    {feature.icon}
                  </div>
                  <CardTitle className={`text-xl group-hover:text-primary transition-colors duration-300 ${
                    index % 2 === 1 ? 'group-hover:text-accent2' : ''
                  }`}>{feature.title}</CardTitle>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section - Enhanced with accent2 */}
      <section className="relative bg-gradient-to-br from-muted/30 via-muted/20 to-muted/30 py-20 md:py-28 overflow-hidden">
        {/* Decorative dual-color glows */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-primary/10 to-accent2/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-accent2/5 to-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-primary/5 via-accent2/5 to-primary/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-6">
                Everything You Need to Succeed
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our platform provides all of tools and features you need to take your business to the next level.
              </p>
              <div className="grid gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3 group">
                    <div className={`p-1 rounded-full group-hover:scale-110 transition-colors duration-300 ${
                      index % 2 === 0 ? 'bg-primary/10' : 'bg-accent2/10'
                    } group-hover:${index % 2 === 0 ? 'bg-primary/20' : 'bg-accent2/20'}`}>
                      <CheckCircle2 className={`h-5 w-5 flex-shrink-0 transition-transform duration-300 ${
                        index % 2 === 1 ? 'text-accent2' : 'text-primary'
                      }`} />
                    </div>
                    <span className={`text-base group-hover:text-foreground transition-colors duration-300 ${
                      index % 2 === 1 ? 'group-hover:text-accent2' : ''
                    }`}>{benefit}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" className="mt-8 bg-gradient-to-r from-primary to-accent2 shadow-lg shadow-primary/25 hover:shadow-accent2/40 transition-all hover:-translate-y-1 hover:scale-105" asChild>
                <Link href="/contact">
                  Start Your Journey
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-accent2/10 to-primary/5 flex items-center justify-center relative overflow-hidden group">
                {/* Animated Glow - dual color */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-accent2/10 to-primary/0 animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-accent2/0 via-primary/10 to-accent2/0 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <Award className="h-48 w-48 text-primary/20 group-hover:scale-110 group-hover:text-primary/30 transition-all duration-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Enhanced with vibrant gradient */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent2/5 via-background to-accent2/5 rounded-full blur-3xl opacity-30"></div>

        <div className="container mx-auto px-4">
          <Card className="border-2 bg-gradient-to-br from-primary via-accent2 to-primary text-primary-foreground overflow-hidden relative shadow-2xl shadow-accent2/20">
            {/* Animated gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-accent2/30 to-primary/0 animate-pulse"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-accent2/0 via-primary/20 to-accent2/0 animate-pulse" style={{ animationDelay: '0.5s' }}></div>

            <CardContent className="p-12 md:p-16 text-center relative z-10">
              <Rocket className="h-16 w-16 mx-auto mb-6 opacity-50" />
              <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Join our community of successful businesses and start transforming your digital presence today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="bg-accent2 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1" asChild>
                  <Link href="/contact">
                    Get Started Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary hover:shadow-lg transition-all" asChild>
                  <Link href="/services">Explore Services</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  )
}
