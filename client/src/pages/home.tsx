import { motion } from "framer-motion";
import { 
  Moon, 
  Brain, 
  Zap, 
  BarChart3, 
  Shield, 
  Smartphone,
  Star,
  Check,
  ArrowRight,
  Menu,
  X,
  ChevronRight
} from "lucide-react";
import { useState } from "react";
import heroImage from "@assets/generated_images/lumina_sleep_device_hero.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass" role="navigation" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center gap-2" data-testid="link-home" aria-label="Lumina Home">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Moon className="w-4 h-4 text-background" aria-hidden="true" />
            </div>
            <span className="text-xl font-bold tracking-tight">Lumina</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-features">Features</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-how-it-works">How It Works</a>
            <a href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-testimonials">Reviews</a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-pricing">Pricing</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="button-login">
              Log In
            </button>
            <button className="px-5 py-2.5 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:opacity-90 transition-opacity glow-primary" data-testid="button-get-started">
              Get Started
            </button>
          </div>

          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            data-testid="button-mobile-menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden glass border-t border-border"
        >
          <div className="px-4 py-6 space-y-4">
            <a href="#features" className="block text-foreground py-2" data-testid="link-features-mobile">Features</a>
            <a href="#how-it-works" className="block text-foreground py-2" data-testid="link-how-it-works-mobile">How It Works</a>
            <a href="#testimonials" className="block text-foreground py-2" data-testid="link-testimonials-mobile">Reviews</a>
            <a href="#pricing" className="block text-foreground py-2" data-testid="link-pricing-mobile">Pricing</a>
            <hr className="border-border" />
            <button className="block w-full text-left py-2 text-muted-foreground" data-testid="button-login-mobile">Log In</button>
            <button className="w-full px-5 py-3 bg-primary text-primary-foreground rounded-full text-sm font-semibold" data-testid="button-get-started-mobile">
              Get Started
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20" aria-labelledby="hero-heading">
      <div className="absolute inset-0 gradient-radial from-secondary/10 via-transparent to-transparent" aria-hidden="true" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center lg:text-left"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
              <span className="text-xs sm:text-sm text-muted-foreground">Now shipping worldwide</span>
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              id="hero-heading"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-balance"
            >
              Sleep smarter.
              <br />
              <span className="text-gradient">Wake refreshed.</span>
            </motion.h1>

            <motion.p 
              variants={fadeInUp}
              className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 text-balance"
            >
              Lumina uses advanced AI to analyze your sleep patterns, optimize your environment, and help you achieve the deep, restorative rest you deserve.
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="group px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg hover:opacity-90 transition-all glow-primary flex items-center justify-center gap-2" data-testid="button-hero-cta">
                Pre-order Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </button>
              <button className="px-8 py-4 glass rounded-full font-medium text-lg hover:bg-muted/50 transition-colors" data-testid="button-hero-secondary">
                Watch Demo
              </button>
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-10 flex items-center gap-6 justify-center lg:justify-start">
              <div className="flex -space-x-3" aria-label="Customer avatars">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-muted to-muted-foreground/20 border-2 border-background" />
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1" aria-label="5 star rating">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">10,000+ happy sleepers</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" aria-hidden="true" />
            <img 
              src={heroImage} 
              alt="Lumina sleep optimization device - a sleek white pod with soft blue LED glow" 
              className="w-full h-auto animate-float rounded-3xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: Brain,
    title: "AI Sleep Analysis",
    description: "Advanced algorithms learn your unique patterns to deliver personalized insights and recommendations."
  },
  {
    icon: Moon,
    title: "Smart Environment",
    description: "Automatically adjusts lighting, temperature, and sound to create your perfect sleep conditions."
  },
  {
    icon: Zap,
    title: "Gentle Wake",
    description: "Wake up naturally during your lightest sleep phase feeling energized, not groggy."
  },
  {
    icon: BarChart3,
    title: "Sleep Scoring",
    description: "Track your progress with detailed metrics and celebrate improvements in your sleep quality."
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "All data stays on your device. Your sleep data is yours — we never sell or share it."
  },
  {
    icon: Smartphone,
    title: "Companion App",
    description: "Seamless iOS and Android integration with beautiful visualizations and actionable insights."
  }
];

function Features() {
  return (
    <section id="features" className="py-24 md:py-32 relative" aria-labelledby="features-heading">
      <div className="absolute inset-0 noise" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16 md:mb-20"
        >
          <motion.p variants={fadeInUp} className="text-sm uppercase tracking-widest text-primary font-medium mb-4">
            Features
          </motion.p>
          <motion.h2 variants={fadeInUp} id="features-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance">
            Everything you need for
            <br />
            <span className="text-gradient">better sleep</span>
          </motion.h2>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {features.map((feature, index) => (
            <motion.article 
              key={index}
              variants={fadeInUp}
              className="group p-6 md:p-8 rounded-2xl glass hover:bg-card/80 transition-all duration-300 hover:glow-secondary"
              data-testid={`card-feature-${index}`}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-primary" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const steps = [
  {
    number: "01",
    title: "Place Lumina",
    description: "Set up your Lumina device on your nightstand. It takes less than 2 minutes."
  },
  {
    number: "02",
    title: "Sleep Naturally",
    description: "Lumina silently monitors your environment and sleep patterns through the night."
  },
  {
    number: "03",
    title: "Wake Optimized",
    description: "Review your sleep insights and let Lumina improve your rest over time."
  }
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-card/30" aria-labelledby="how-it-works-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16 md:mb-20"
        >
          <motion.p variants={fadeInUp} className="text-sm uppercase tracking-widest text-primary font-medium mb-4">
            How It Works
          </motion.p>
          <motion.h2 variants={fadeInUp} id="how-it-works-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance">
            Simple setup,
            <br />
            <span className="text-gradient">powerful results</span>
          </motion.h2>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-8 md:gap-12"
        >
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              variants={fadeInUp}
              className="relative text-center md:text-left"
              data-testid={`step-${index}`}
            >
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+3rem)] w-[calc(100%-3rem)] h-px bg-gradient-to-r from-border to-transparent" aria-hidden="true" />
              )}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground text-2xl font-bold mb-6">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto md:mx-0">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Designer",
    content: "I've tried every sleep tracker on the market. Lumina is different — it actually helped me understand WHY I wasn't sleeping well and fixed it.",
    rating: 5
  },
  {
    name: "Marcus Johnson",
    role: "Software Engineer",
    content: "The gentle wake feature changed my mornings completely. No more jarring alarms — I wake up naturally and feel amazing.",
    rating: 5
  },
  {
    name: "Emily Rodriguez",
    role: "Fitness Coach",
    content: "My clients always ask about recovery. Now I recommend Lumina to everyone. The sleep quality improvements are measurable.",
    rating: 5
  }
];

function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 relative overflow-hidden" aria-labelledby="testimonials-heading">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2" aria-hidden="true" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16 md:mb-20"
        >
          <motion.p variants={fadeInUp} className="text-sm uppercase tracking-widest text-primary font-medium mb-4">
            Testimonials
          </motion.p>
          <motion.h2 variants={fadeInUp} id="testimonials-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance">
            Loved by
            <span className="text-gradient"> thousands</span>
          </motion.h2>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-6 md:gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.blockquote
              key={index}
              variants={fadeInUp}
              className="p-6 md:p-8 rounded-2xl glass"
              data-testid={`testimonial-${index}`}
            >
              <div className="flex items-center gap-1 mb-4" aria-label={`${testimonial.rating} star rating`}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" aria-hidden="true" />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-6">"{testimonial.content}"</p>
              <footer className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30" aria-hidden="true" />
                <div>
                  <cite className="not-italic font-semibold">{testimonial.name}</cite>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const pricingPlans = [
  {
    name: "Lumina Lite",
    price: 199,
    description: "Perfect for getting started with sleep optimization",
    features: [
      "Sleep tracking & analysis",
      "Basic environment sensing",
      "Smart alarm",
      "Mobile app access",
      "1-year warranty"
    ],
    popular: false
  },
  {
    name: "Lumina Pro",
    price: 349,
    description: "Our most popular choice for serious sleepers",
    features: [
      "Everything in Lite, plus:",
      "AI-powered insights",
      "Environment control integration",
      "Advanced sleep coaching",
      "Priority support",
      "2-year warranty"
    ],
    popular: true
  },
  {
    name: "Lumina Elite",
    price: 499,
    description: "The ultimate sleep optimization experience",
    features: [
      "Everything in Pro, plus:",
      "Lifetime AI updates",
      "Family sharing (up to 4)",
      "White-glove setup",
      "Dedicated sleep coach",
      "Lifetime warranty"
    ],
    popular: false
  }
];

function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-card/30" aria-labelledby="pricing-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16 md:mb-20"
        >
          <motion.p variants={fadeInUp} className="text-sm uppercase tracking-widest text-primary font-medium mb-4">
            Pricing
          </motion.p>
          <motion.h2 variants={fadeInUp} id="pricing-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance">
            Invest in your
            <span className="text-gradient"> rest</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose the plan that fits your sleep goals. All plans include free shipping and a 30-day money-back guarantee.
          </motion.p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-6 md:gap-8"
        >
          {pricingPlans.map((plan, index) => (
            <motion.article
              key={index}
              variants={fadeInUp}
              className={`relative p-6 md:p-8 rounded-2xl ${plan.popular ? 'bg-gradient-to-b from-primary/10 to-secondary/5 border-2 border-primary/30' : 'glass'}`}
              data-testid={`card-pricing-${index}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">${plan.price}</span>
                <span className="text-muted-foreground ml-2">one-time</span>
              </div>
              <ul className="space-y-3 mb-8" aria-label={`${plan.name} features`}>
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <button 
                className={`w-full py-3 rounded-full font-semibold transition-all ${plan.popular ? 'bg-primary text-primary-foreground hover:opacity-90 glow-primary' : 'glass hover:bg-muted/50'}`}
                data-testid={`button-pricing-${index}`}
              >
                Pre-order Now
              </button>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden" aria-labelledby="cta-heading">
      <div className="absolute inset-0 gradient-radial from-primary/10 via-transparent to-transparent" aria-hidden="true" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl" aria-hidden="true" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} id="cta-heading" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-balance">
            Ready to transform
            <br />
            <span className="text-gradient">your sleep?</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Join thousands of people who've already discovered the power of optimized sleep. Your best rest starts tonight.
          </motion.p>
          <motion.div variants={fadeInUp} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg hover:opacity-90 transition-all glow-primary flex items-center justify-center gap-2" data-testid="button-cta-primary">
              Get Lumina Now
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </button>
            <button className="px-8 py-4 glass rounded-full font-medium text-lg hover:bg-muted/50 transition-colors" data-testid="button-cta-secondary">
              Talk to Sales
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 md:py-16 border-t border-border" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4" data-testid="link-footer-home">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Moon className="w-4 h-4 text-background" aria-hidden="true" />
              </div>
              <span className="text-xl font-bold tracking-tight">Lumina</span>
            </a>
            <p className="text-sm text-muted-foreground max-w-xs">
              AI-powered sleep optimization for a better, more rested you.
            </p>
          </div>

          <nav aria-label="Product links">
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a></li>
              <li><a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">FAQ</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Compare</a></li>
            </ul>
          </nav>

          <nav aria-label="Company links">
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Blog</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Careers</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Press</a></li>
            </ul>
          </nav>

          <nav aria-label="Legal links">
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Cookies</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</a></li>
            </ul>
          </nav>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 Lumina Sleep Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Twitter" data-testid="link-social-twitter">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Instagram" data-testid="link-social-instagram">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="LinkedIn" data-testid="link-social-linkedin">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
