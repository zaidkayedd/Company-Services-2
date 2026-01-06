import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Code2, Smartphone, Cloud, Palette, BarChart3, Cpu, ArrowRight, CheckCircle2, Search, PenTool, Rocket, Settings, ChevronRight, Sparkles } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: <Code2 className="h-12 w-12 text-primary" />,
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies that deliver exceptional user experiences.',
      features: ['Responsive Design', 'Progressive Web Apps', 'E-commerce Solutions', 'CMS Development'],
    },
    {
      icon: <Smartphone className="h-12 w-12 text-accent2" />,
      title: 'Mobile Applications',
      description: 'Native and cross-platform mobile apps for iOS and Android that engage and delight users.',
      features: ['iOS Development', 'Android Development', 'Cross-Platform Apps', 'App Maintenance'],
    },
    {
      icon: <Cloud className="h-12 w-12 text-primary" />,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and services that power your business growth and innovation.',
      features: ['Cloud Migration', 'DevOps & CI/CD', 'Serverless Architecture', 'Cloud Security'],
    },
    {
      icon: <Palette className="h-12 w-12 text-accent2" />,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive designs that create memorable user experiences and drive engagement.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    },
    {
      icon: <BarChart3 className="h-12 w-12 text-primary" />,
      title: 'Digital Marketing',
      description: 'Data-driven marketing strategies that increase visibility, engagement, and conversions.',
      features: ['SEO Optimization', 'Content Marketing', 'Social Media', 'Analytics & Reporting'],
    },
    {
      icon: <Cpu className="h-12 w-12 text-accent2" />,
      title: 'AI & Machine Learning',
      description: 'Intelligent solutions that automate processes and unlock valuable insights from your data.',
      features: ['Natural Language Processing', 'Predictive Analytics', 'Computer Vision', 'Automation'],
    },
  ]

  const benefits = [
    'Dedicated project manager',
    'Agile development methodology',
    'Transparent communication',
    'Quality assurance testing',
    'Post-launch support',
    'Competitive pricing',
  ]

  const processInfo = [
    {
      icon: <Settings className="h-6 w-6" />,
      title: 'Agile Development',
      desc: 'Iterative approach with regular feedback loops',
    },
    {
      icon: <Search className="h-6 w-6" />,
      title: 'Quality First',
      desc: 'Comprehensive testing at every stage',
    },
    {
      icon: <Rocket className="h-6 w-6" />,
      title: 'Fast Delivery',
      desc: 'Efficient processes for timely launch',
    },
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20 py-20 md:py-28">
        {/* Glow Orbs with accent2 */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent2/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-primary/5 via-accent2/10 to-primary/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center rounded-full border bg-gradient-to-r from-primary/10 to-accent2/10 px-4 py-1.5 text-sm mb-6">
              <Sparkles className="h-4 w-4 text-accent2 mr-2" />
              <span className="bg-gradient-to-r from-primary to-accent2 bg-clip-text text-transparent font-medium">Our Services</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
              Digital Solutions That
              <span className="bg-gradient-to-r from-primary to-accent2 bg-clip-text text-transparent"> Drive Results</span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl mb-8 max-w-2xl mx-auto">
              We offer comprehensive services to help your business thrive in the digital age. From concept to launch and beyond.
            </p>
            <Button size="lg" className="bg-gradient-to-r from-primary to-accent2 shadow-lg shadow-primary/25 hover:shadow-accent2/40 transition-all hover:-translate-y-1 hover:scale-105" asChild>
              <Link href="/contact">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Card key={index} className={`border-2 hover:border-primary/50 transition-all hover:shadow-lg ${
                index % 2 === 1 ? 'hover:shadow-accent2/20' : ''
              }`}>
                <CardHeader>
                  <div className={`mb-4 p-3 rounded-xl inline-block transition-all duration-300 ${
                    index % 2 === 1 ? 'bg-accent2/10' : 'bg-primary/10'
                  }`}>
                    {service.icon}
                  </div>
                  <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className={`h-4 w-4 flex-shrink-0 ${
                          featureIndex % 2 === 1 && index % 2 === 1 ? 'text-accent2' : 'text-primary'
                        }`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section - Redesigned */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent2/10 py-20 md:py-28 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-primary/10 to-accent2/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-gradient-to-bl from-accent2/5 to-primary/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center rounded-full border bg-gradient-to-r from-primary/10 to-accent2/10 px-4 py-1.5 text-sm mb-6">
              <Sparkles className="h-4 w-4 text-accent2 mr-2" />
              <span className="bg-gradient-to-r from-primary to-accent2 bg-clip-text text-transparent font-medium">Our Process</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
              How We Bring Ideas to Life
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery every time, with attention to detail at every step.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="relative">
              {/* Connecting Line */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent2/50 to-primary transform -translate-y-1/2"></div>

              <div className="grid md:grid-cols-4 gap-8">
                {[
                  { step: '01', title: 'Discovery', description: 'Understanding your needs and goals', icon: <Search className="h-8 w-8" />, color: 'from-blue-500 to-cyan-500' },
                  { step: '02', title: 'Design', description: 'Creating intuitive and beautiful designs', icon: <PenTool className="h-8 w-8" />, color: 'from-purple-500 to-pink-500' },
                  { step: '03', title: 'Develop', description: 'Building with modern technologies', icon: <Code2 className="h-8 w-8" />, color: 'from-orange-500 to-red-500' },
                  { step: '04', title: 'Deploy', description: 'Launching and supporting your product', icon: <Rocket className="h-8 w-8" />, color: 'from-green-500 to-emerald-500' },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="relative group cursor-pointer"
                  >
                    {/* Card */}
                    <div className="relative bg-background/80 backdrop-blur border-2 border-primary/20 rounded-2xl p-6 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
                      {/* Step Badge */}
                      <div className={`absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r ${item.color} text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform duration-300`}>
                        {item.step}
                      </div>

                      {/* Icon Container */}
                      <div className={`mt-4 mb-4 w-16 h-16 mx-auto rounded-xl bg-gradient-to-r ${item.color} p-0.5`}>
                        <div className="w-full h-full bg-background rounded-xl flex items-center justify-center text-primary">
                          {item.icon}
                        </div>
                      </div>

                      {/* Content */}
                      <h3 className="text-lg font-bold text-center mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground text-center">{item.description}</p>

                      {/* Hover Arrow */}
                      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <ChevronRight className="h-5 w-5 text-primary" />
                      </div>
                    </div>

                    {/* Connecting Arrow for Mobile */}
                    <div className="md:hidden flex justify-center mt-4">
                      <ChevronRight className="h-6 w-6 text-primary/50" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Process Info */}
            <div className="mt-16 grid md:grid-cols-3 gap-6">
              {processInfo.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-background/50 border border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-lg"
                >
                  <div className={`flex-shrink-0 w-12 h-12 rounded-lg ${
                    index % 2 === 1 ? 'bg-accent2/10' : 'bg-primary/10'
                  } flex items-center justify-center ${
                    index % 2 === 1 ? 'text-accent2' : 'text-primary'
                  }`}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-6">
                Why Choose Us?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We combine technical excellence with a customer-centric approach to deliver solutions that exceed expectations.
              </p>
              <div className="grid gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className={`h-5 w-5 text-primary flex-shrink-0 ${
                      index % 2 === 1 ? 'text-accent2' : ''
                    }`} />
                    <span className="text-base">{benefit}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" className="mt-8 bg-gradient-to-r from-primary to-accent2 shadow-lg shadow-primary/25 hover:shadow-accent2/40 transition-all hover:-translate-y-1 hover:scale-105" asChild>
                <Link href="/contact">
                  Start Your Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-accent2/10 to-primary/5 flex items-center justify-center">
                <Cpu className="h-48 w-48 text-primary/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted/30 py-20 md:py-28">
        <div className="container mx-auto px-4">
          <Card className="border-2 bg-gradient-to-br from-primary via-accent2 to-primary text-primary-foreground overflow-hidden">
            <CardContent className="p-12 md:p-16 text-center">
              <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl mb-4">
                Ready to Start Your Project?
              </h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Let's discuss how we can help bring your vision to life.
              </p>
              <Button size="lg" variant="secondary" className="bg-accent2 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1" asChild>
                <Link href="/contact">
                  Get a Free Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  )
}
