import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Linkedin, Twitter, Mail, ArrowRight, Briefcase, MapPin, Sparkles } from 'lucide-react'

export default function Team() {
  const leadership = [
    {
      name: 'John Smith',
      role: 'CEO & Founder',
      initials: 'JS',
      color: 'bg-gradient-to-br from-primary to-accent2 text-primary-foreground',
      bio: 'Visionary leader with 15+ years of experience in technology and business strategy.',
      socials: { linkedin: '#', twitter: '#', email: 'john@company.com' },
    },
    {
      name: 'Sarah Johnson',
      role: 'CTO',
      initials: 'SJ',
      color: 'bg-gradient-to-br from-accent2 to-primary text-primary-foreground',
      bio: 'Technical expert passionate about building scalable and innovative solutions.',
      socials: { linkedin: '#', twitter: '#', email: 'sarah@company.com' },
    },
    {
      name: 'Michael Chen',
      role: 'COO',
      initials: 'MC',
      color: 'bg-gradient-to-br from-primary to-accent2 text-primary-foreground',
      bio: 'Operations specialist focused on efficiency and delivering exceptional results.',
      socials: { linkedin: '#', twitter: '#', email: 'michael@company.com' },
    },
  ]

  const teamMembers = [
    {
      name: 'Emily Davis',
      role: 'Lead Developer',
      initials: 'ED',
      department: 'Engineering',
      bio: 'Full-stack developer with expertise in modern web technologies.',
    },
    {
      name: 'David Wilson',
      role: 'Senior Designer',
      initials: 'DW',
      department: 'Design',
      bio: 'Creative designer specializing in user-centered design experiences.',
    },
    {
      name: 'Lisa Anderson',
      role: 'Product Manager',
      initials: 'LA',
      department: 'Product',
      bio: 'Strategic thinker passionate about building products people love.',
    },
    {
      name: 'James Taylor',
      role: 'DevOps Engineer',
      initials: 'JT',
      department: 'Engineering',
      bio: 'Cloud infrastructure expert ensuring reliable and scalable systems.',
    },
    {
      name: 'Amanda Brown',
      role: 'Marketing Lead',
      initials: 'AB',
      department: 'Marketing',
      bio: 'Digital marketing specialist driving brand awareness and growth.',
    },
    {
      name: 'Robert Martinez',
      role: 'Data Scientist',
      initials: 'RM',
      department: 'Analytics',
      bio: 'AI and machine learning expert turning data into actionable insights.',
    },
  ]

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
              <span className="bg-gradient-to-r from-primary to-accent2 bg-clip-text text-transparent font-medium">Our Team</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
              Meet the People Behind
              <span className="bg-gradient-to-r from-primary to-accent2 bg-clip-text text-transparent"> Our Success</span>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl mb-8 max-w-2xl mx-auto">
              A talented team of professionals dedicated to delivering excellence and innovation in every project.
            </p>
            <Button size="lg" className="bg-gradient-to-r from-primary to-accent2 shadow-lg shadow-primary/25 hover:shadow-accent2/40 transition-all hover:-translate-y-1 hover:scale-105" asChild>
              <Link href="/contact">
                Join Our Team
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
              Leadership Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experienced leaders guiding our vision and driving our success.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {leadership.map((leader, index) => (
              <Card key={index} className="border-2 text-center hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20 transition-all hover:-translate-y-2">
                <CardContent className="p-6">
                  <Avatar className="h-24 w-24 mx-auto mb-4">
                    <AvatarFallback className={leader.color}>
                      <span className="text-3xl font-bold">{leader.initials}</span>
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-semibold mb-1">{leader.name}</h3>
                  <Badge variant="secondary" className="mb-4 bg-gradient-to-r from-primary to-accent2 text-primary-foreground">{leader.role}</Badge>
                  <p className="text-muted-foreground text-sm mb-4">{leader.bio}</p>
                  <div className="flex justify-center gap-2">
                    <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-primary/10 hover:text-primary">
                      <Linkedin className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-accent2/10 hover:text-accent2">
                      <Twitter className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-primary/10 hover:text-primary">
                      <Mail className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="bg-gradient-to-br from-muted/30 via-muted/20 to-muted/30 py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
              Our Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Talented individuals working together to create amazing products.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, index) => (
              <Card key={index} className={`border hover:border-primary/50 transition-all hover:shadow-lg ${
                index % 2 === 1 ? 'hover:shadow-accent2/20' : ''
              }`}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarFallback className={`bg-gradient-to-br ${index % 2 === 1 ? 'from-accent2 to-primary' : 'from-primary to-accent2'} text-primary-foreground`}>
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mb-2">
                        <Briefcase className="h-3 w-3" />
                        <span>{member.role}</span>
                      </div>
                      <Badge variant="outline" className={`text-xs mb-3 ${
                        index % 2 === 1 ? 'border-accent2/50 text-accent2' : ''
                      }`}>
                        {member.department}
                      </Badge>
                      <p className="text-sm text-muted-foreground">{member.bio}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-6">
                Our Culture
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We foster an environment of creativity, collaboration, and continuous learning. Our team is our greatest asset, and we invest in their growth and well-being.
              </p>
              <div className="space-y-4">
                {[
                  { icon: <div className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-accent2" />, text: 'Remote-first culture with flexible working hours' },
                  { icon: <div className="h-2 w-2 rounded-full bg-gradient-to-r from-accent2 to-primary" />, text: 'Continuous learning and professional development' },
                  { icon: <div className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-accent2" />, text: 'Collaborative and inclusive work environment' },
                  { icon: <div className="h-2 w-2 rounded-full bg-gradient-to-r from-accent2 to-primary" />, text: 'Competitive compensation and benefits' },
                  { icon: <div className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-accent2" />, text: 'Regular team events and activities' },
                  { icon: <div className="h-2 w-2 rounded-full bg-gradient-to-r from-accent2 to-primary" />, text: 'Opportunities for growth and advancement' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    {item.icon}
                    <span className="text-base">{item.text}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" className="mt-8 bg-gradient-to-r from-primary to-accent2 shadow-lg shadow-primary/25 hover:shadow-accent2/40 transition-all hover:-translate-y-1 hover:scale-105" asChild>
                <Link href="/contact">
                  Open Positions
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-accent2/10 to-primary/5 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-accent2/10 to-primary/0 animate-pulse"></div>
                <MapPin className="h-48 w-48 text-primary/20" />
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
                Want to Join Our Team?
              </h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                We're always looking for talented individuals to join our growing team.
              </p>
              <Button size="lg" variant="secondary" className="bg-accent2 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1" asChild>
                <Link href="/contact">
                  View Open Positions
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
