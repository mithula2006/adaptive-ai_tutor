'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  BarChart3,
  Brain,
  Zap,
  Trophy,
  ArrowRight,
  Check,
  Users,
  TrendingUp,
  BookOpen,
  Sparkles,
} from 'lucide-react'

interface LandingPageProps {
  onGetStarted?: () => void
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: 'AI-Powered Learning',
      description: 'Personalized tutoring powered by advanced reinforcement learning algorithms',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Real-Time Adaptation',
      description: 'Content adapts instantly based on your performance and emotional state',
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Advanced Analytics',
      description: 'Detailed insights into your learning patterns and progress',
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: 'Gamification',
      description: 'Compete with others, earn achievements, and build streaks',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Community',
      description: 'Join study groups and collaborate with learners worldwide',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Track Progress',
      description: 'Monitor your growth with comprehensive performance metrics',
    },
  ]

  const stats = [
    { number: '50K+', label: 'Active Learners' },
    { number: '500K+', label: 'Questions Answered' },
    { number: '98%', label: 'Satisfaction Rate' },
    { number: '2.5x', label: 'Faster Learning' },
  ]

  const testimonials = [
    {
      name: 'Alex Chen',
      role: 'Advanced Student',
      quote: 'NeuroTutor transformed my learning. I went from struggling to mastering Calculus in just 3 months!',
      avatar: '👨‍🎓',
    },
    {
      name: 'Maria Garcia',
      role: 'Math Teacher',
      quote: 'My students love the personalized learning. Their engagement and scores have improved significantly.',
      avatar: '👩‍🏫',
    },
    {
      name: 'James Wilson',
      role: 'Expert Level',
      quote: 'The RL adaptation is incredible. It always knows exactly what I need to focus on next.',
      avatar: '🧑‍💼',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-lg text-foreground">NeuroTutor</span>
          </div>
          <Button onClick={onGetStarted}>Get Started</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Learn Smarter with
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> AI</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-lg">
              Experience personalized tutoring that adapts to your emotions and learning style. Master any subject faster with
              advanced reinforcement learning.
            </p>
            <div className="flex gap-4">
              <Button size="lg" onClick={onGetStarted}>
                Start Learning Today
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Hero Visualization */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-3xl" />
            <Card className="relative bg-gradient-to-br from-card to-card/50 border-border/50 shadow-2xl">
              <CardContent className="p-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-primary/10 rounded-lg border border-primary/20">
                    <span className="text-sm font-semibold text-foreground">Knowledge Level</span>
                    <span className="text-lg font-bold text-primary">Advanced</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                    <span className="text-sm font-semibold text-foreground">Emotion State</span>
                    <span className="text-lg font-bold text-secondary">Focused</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-accent/10 rounded-lg border border-accent/20">
                    <span className="text-sm font-semibold text-foreground">Accuracy Rate</span>
                    <span className="text-lg font-bold text-accent">87%</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-6">
                    <div className="p-3 bg-muted rounded-lg text-center">
                      <p className="text-xs text-muted-foreground">Questions</p>
                      <p className="text-xl font-bold text-foreground">24</p>
                    </div>
                    <div className="p-3 bg-muted rounded-lg text-center">
                      <p className="text-xs text-muted-foreground">Score</p>
                      <p className="text-xl font-bold text-primary">2,450 XP</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/50 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {stat.number}
                </p>
                <p className="text-muted-foreground mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Powerful Features for Modern Learning</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to master any subject with intelligent adaptation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-gradient-to-br from-card to-card/50 border-border/50 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Loved by Learners</h2>
            <p className="text-xl text-muted-foreground">Join thousands of students transforming their learning</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gradient-to-br from-background to-background border-border">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{testimonial.avatar}</span>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Simple Pricing</h2>
            <p className="text-xl text-muted-foreground">Choose the plan that works for you</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: 'Free',
                features: ['5 questions per day', 'Basic analytics', 'Limited topics'],
              },
              {
                name: 'Pro',
                price: '$9.99/mo',
                popular: true,
                features: ['Unlimited questions', 'Advanced analytics', 'All topics', 'Priority support', 'Challenges'],
              },
              {
                name: 'Ultimate',
                price: '$19.99/mo',
                features: ['All Pro features', 'Study groups', 'Certification', '1-on-1 sessions', 'Custom learning paths'],
              },
            ].map((plan, index) => (
              <Card
                key={index}
                className={`transition-all ${plan.popular ? 'border-primary shadow-xl md:scale-105' : 'border-border'
                  } bg-gradient-to-br from-card to-card/50`}
              >
                <CardContent className="p-8">
                  {plan.popular && (
                    <div className="mb-4">
                      <span className="bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6">
                    {plan.price}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-primary" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" variant={plan.popular ? 'default' : 'outline'} onClick={onGetStarted}>
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Learning?</h2>
          <p className="text-xl mb-8 opacity-90">Join thousands of students already mastering subjects with NeuroTutor</p>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90" onClick={onGetStarted}>
            Start Free Today
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>
                  <a href="#features" className="hover:text-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-foreground transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Cookies
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-foreground">NeuroTutor</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2024 NeuroTutor. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
