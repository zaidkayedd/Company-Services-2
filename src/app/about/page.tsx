'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Target, Heart, Lightbulb, Users, Award, Globe, Sparkles } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: 'Customer First',
      description: 'Our customers are at the heart of everything we do. We prioritize their success above all else.',
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-accent2" />,
      title: 'Innovation',
      description: 'We constantly push boundaries and embrace new technologies to deliver cutting-edge solutions.',
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and foster a culture of open communication.',
    },
    {
      icon: <Award className="h-8 w-8 text-accent2" />,
      title: 'Excellence',
      description: 'We strive for perfection in every project, delivering quality that exceeds expectations.',
    },
  ]

  const timeline = [
    {
      year: '2014',
      title: 'Company Founded',
      description: 'Started as a small team with big dreams and a passion for technology.',
    },
    {
      year: '2016',
      title: 'First Major Client',
      description: 'Signed our first enterprise contract, marking a significant milestone.',
    },
    {
      year: '2019',
      title: 'Expanded Services',
      description: 'Grew our offerings to include cloud solutions and mobile development.',
    },
    {
      year: '2022',
      title: 'Global Reach',
      description: 'Opened offices in three countries, serving clients worldwide.',
    },
    {
      year: '2024',
      title: 'Award Winning',
      description: 'Received multiple industry awards for innovation and excellence.',
    },
  ]

  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())
  const timelineRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0')
            setVisibleItems((prev) => new Set([...prev, index]))
          }
        })
      },
      { threshold: 0.2 }
    )

    timelineRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => {
      timelineRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref)
      })
    }
  }, [])

  return (
    <main className="min-h-screen">
      {/* Hero Section - Enhanced */}
      <section className="relative bg-gradient-to-br from-background via-background to-muted/20 py-20 md:py-28 overflow-hidden">
        {/* Glow Orbs with accent2 */}
        <div className="absolute top-20 right-20 w-80 h-80 bg-gradient-to-br from-primary/10 to-accent2/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-br from-accent2/5 to-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6 relative">
              <span className="bg-gradient-to-r from-foreground via-foreground to-foreground bg-clip-text text-transparent">
                About Us
              </span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl mb-8">
              We are a team of passionate innovators dedicated to transforming businesses through technology. Our mission is to create solutions that make a difference.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section - Enhanced */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary/5 via-accent2/10 to-primary/5 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center rounded-full border bg-gradient-to-r from-primary/10 to-accent2/10 px-4 py-1.5 text-sm mb-6 shadow-lg shadow-primary/20">
                <Sparkles className="h-4 w-4 text-accent2 mr-2" />
                <span className="bg-gradient-to-r from-primary to-accent2 bg-clip-text text-transparent font-medium">Our Mission</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-6">
                Empowering Businesses Through Innovation
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Since our founding, we have been committed to delivering exceptional digital solutions that drive growth and success for our clients. We believe in the power of technology to transform businesses and create opportunities.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Our team of experts combines deep industry knowledge with cutting-edge technical expertise to deliver results that matter. We don't just build software—we build partnerships that last.
              </p>
              <div className="flex gap-4">
                <Button size="lg" className="shadow-lg shadow-primary/25 hover:shadow-accent2/40 transition-all hover:-translate-y-1 bg-gradient-to-r from-primary to-accent2" asChild>
                  <Link href="/contact">
                    Work With Us
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="hover:bg-accent2/5 hover:border-accent2/50 transition-all" asChild>
                  <Link href="/team">Meet the Team</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-accent2/10 to-primary/5 flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-accent2/10 to-primary/0 animate-pulse"></div>
                <Target className="h-48 w-48 text-primary/20 group-hover:scale-110 group-hover:text-primary/30 transition-all duration-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section - Enhanced */}
      <section className="relative bg-gradient-to-br from-muted/30 via-muted/20 to-muted/30 py-20 md:py-28 overflow-hidden">
        {/* Decorative Glows */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-primary/10 to-accent2/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-accent2/5 to-primary/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do and define who we are.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card key={index} className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 group">
                <CardHeader>
                  <div className={`mb-4 p-3 rounded-xl inline-block group-hover:scale-110 transform transition-colors duration-300 ${
                    index % 2 === 1 ? 'bg-accent2/10' : 'bg-primary/10'
                  } group-hover:${index % 2 === 1 ? 'bg-accent2/20' : 'bg-primary/20'}`}>
                    {value.icon}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">{value.title}</CardTitle>
                  <CardDescription className="text-base">{value.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section with Scroll Animations - Enhanced */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary/5 via-accent2/10 to-primary/5 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A timeline of our growth and achievements over the years.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  ref={(el) => (timelineRefs.current[index] = el)}
                  data-index={index}
                  className={`flex gap-6 transition-all duration-700 ease-out ${
                    visibleItems.has(index)
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 -translate-x-12'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="flex-shrink-0 w-24 text-right">
                    <span className={`text-2xl font-bold transition-all duration-500 inline-block ${
                      visibleItems.has(index)
                        ? `scale-110 ${index % 2 === 0 ? 'text-primary' : 'text-accent2'}`
                        : 'text-muted-foreground scale-100'
                    }`}>
                      {item.year}
                    </span>
                  </div>
                  <div className="flex-1 pb-8 border-l-2 border-primary/20 pl-8 relative">
                    <div className={`absolute left-[-9px] top-0 w-4 h-4 rounded-full shadow-lg shadow-primary/50 transition-all duration-500 ${
                      visibleItems.has(index)
                        ? `scale-125 ${index % 2 === 0 ? 'bg-primary' : 'bg-accent2'}`
                        : 'scale-100 bg-primary'
                    }`}></div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Enhanced */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="container mx-auto px-4">
          <Card className="border-2 bg-gradient-to-br from-primary via-accent2 to-primary text-primary-foreground overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-accent2/20 to-primary/0 animate-pulse"></div>
            <CardContent className="p-12 md:p-16 text-center relative z-10">
              <Globe className="h-16 w-16 mx-auto mb-6 opacity-50" />
              <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl mb-4">
                Join Our Story
              </h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Be part of our journey as we continue to innovate and transform businesses around the world.
              </p>
              <Button size="lg" variant="secondary" className="shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 bg-accent2" asChild>
                <Link href="/contact">Get In Touch</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  )
}
