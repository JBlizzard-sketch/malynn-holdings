import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, TrendingUp, MapPin, Users, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

import heroLand from "@/assets/hero-land-1.jpg";
import heroRanching from "@/assets/hero-ranching.jpg";
import heroBeekeeping from "@/assets/hero-beekeeping.jpg";
import heroCrops from "@/assets/hero-crops.jpg";
import heroHay from "@/assets/hero-hay.jpg";
import heroAgroforestry from "@/assets/hero-agroforestry.jpg";
import heroEcotourism from "@/assets/hero-ecotourism.jpg";

const slides = [
  { image: heroLand, title: "1,200 Acres of Prime Land", subtitle: "Kitui East, Mutomo/Voo — Your gateway to sustainable wealth", cta: "Explore Paddocks" },
  { image: heroRanching, title: "Ranching: 40% ROI", subtitle: "Goats, sheep & camels thrive in Kitui's drought-resilient terrain", cta: "Learn More" },
  { image: heroBeekeeping, title: "Beekeeping: 50kg Per Hive", subtitle: "Natural pollination boosts crop yields by 30% — pure liquid gold", cta: "Discover" },
  { image: heroCrops, title: "Sorghum & Millet: 2-4 Tons/Acre", subtitle: "Drought-resilient crops with guaranteed market demand", cta: "View Details" },
  { image: heroHay, title: "Hay Farming: 10-15 Tons/Acre", subtitle: "Consistent demand from ranchers — steady income guaranteed", cta: "Start Earning" },
  { image: heroAgroforestry, title: "Agroforestry & Carbon Credits", subtitle: "Plant trees, earn carbon credits, build generational wealth", cta: "Learn How" },
  { image: heroEcotourism, title: "Eco-Tourism & Beyond", subtitle: "Safari camps, solar farms, conservation — the future is here", cta: "Explore" },
];

const stats = [
  { icon: MapPin, value: "1,200", label: "Acres Available", suffix: "+" },
  { icon: Users, value: "25", label: "Bookings/Month", suffix: "+" },
  { icon: TrendingUp, value: "40", label: "% ROI on Ranching", suffix: "%" },
  { icon: Calendar, value: "3-10", label: "Year Leases", suffix: "" },
];

const paddocks = [
  { acres: 50, price: "5,000", total: "250,000" },
  { acres: 100, price: "4,500", total: "450,000" },
  { acres: 150, price: "4,000", total: "600,000" },
  { acres: 200, price: "3,000", total: "600,000" },
];

const blogPreviews = [
  { title: "Why Kitui East Is Kenya's Next Agro Goldmine", excerpt: "With 400–800mm annual rainfall and soil pH 6–7.5, this region offers scientifically proven advantages for drought-resilient farming.", category: "Insights" },
  { title: "Ranching in Arid Lands: A 40% ROI Blueprint", excerpt: "Discover how goat and camel ranching in semi-arid Kitui delivers consistent returns that outperform traditional investments.", category: "Ranching" },
  { title: "Beekeeping Meets Science: 30% Yield Boost", excerpt: "Our integrated beekeeping program doesn't just produce honey — it supercharges crop pollination across all paddocks.", category: "Beekeeping" },
];

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <Layout>
      {/* Hero Carousel */}
      <section className="relative h-[85vh] min-h-[600px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <img src={slides[currentSlide].image} alt={slides[currentSlide].title} className="h-full w-full object-cover" loading={currentSlide === 0 ? "eager" : "lazy"} />
            <div className="absolute inset-0 bg-hero-overlay" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 container flex h-full flex-col items-start justify-center">
          <motion.div key={`text-${currentSlide}`} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
            <span className="mb-4 inline-block rounded-full border border-primary/50 bg-primary/20 px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-widest text-primary-foreground backdrop-blur-sm">
              Malynn Holdings Limited
            </span>
            <h1 className="mb-4 max-w-3xl font-display text-4xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-7xl">
              {slides[currentSlide].title}
            </h1>
            <p className="mb-8 max-w-xl text-lg text-primary-foreground/80 md:text-xl">
              {slides[currentSlide].subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/lands">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold text-base px-8">
                  {slides[currentSlide].cta}
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 font-display font-semibold text-base px-8">
                  Book Site Visit
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
          <button onClick={prevSlide} className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/20 text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/30 transition-colors">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setCurrentSlide(i)} className={`h-2 rounded-full transition-all ${i === currentSlide ? "w-8 bg-primary" : "w-2 bg-primary-foreground/40"}`} />
            ))}
          </div>
          <button onClick={nextSlide} className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/20 text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/30 transition-colors">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Tagline */}
      <section className="bg-earth-gradient py-6">
        <div className="container text-center">
          <p className="font-display text-lg font-semibold tracking-wide text-primary-foreground md:text-xl">
            Kitui East Lands: Immense Value for Sustainable Wealth
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-warm-gradient">
        <div className="container">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon className="mx-auto mb-3 h-8 w-8 text-primary" />
                <p className="font-display text-3xl font-bold text-foreground md:text-4xl">
                  {stat.value}{stat.suffix}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Paddocks */}
      <section className="py-20">
        <div className="container">
          <SectionHeading tag="Land Packages" title="Featured Paddocks" description="Flexible lease packages from 50 to 200 acres with 3-10 year renewable terms." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {paddocks.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg hover:border-primary/30"
              >
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-sage">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground">{p.acres} Acres</h3>
                <p className="mt-2 text-3xl font-bold text-primary font-display">KSh {p.price}<span className="text-base font-normal text-muted-foreground">/acre</span></p>
                <p className="mt-1 text-sm text-muted-foreground">Total: KSh {p.total}/yr</p>
                <p className="mt-3 text-xs text-muted-foreground">3–10 year renewable lease</p>
                <Link to="/contact">
                  <Button className="mt-5 w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold" size="sm">
                    Book Now
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <p className="text-lg font-semibold text-primary font-display">🔥 20+ interested parties this month — Don't miss out!</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-warm-gradient">
        <div className="container">
          <SectionHeading tag="Investor Stories" title="What Our Leaseholders Say" description="Real investors, real returns — stories from those who've already made their move." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "James K.", location: "Nairobi", activity: "Goat Ranching", quote: "I started with 50 goats on 50 acres. 18 months later my herd tripled. The Malynn team made it effortless — I visit quarterly and collect returns monthly.", stars: 5 },
              { name: "Mary W.", location: "Mombasa", activity: "Beekeeping + Sorghum", quote: "The dual-income model from bees and sorghum is brilliant. My bees boost my crop yields AND I sell premium honey to Nairobi markets. Best investment I've made.", stars: 5 },
              { name: "Peter O.", location: "Kisumu", activity: "Hay Farming", quote: "I was skeptical about semi-arid land. After seeing the hay yields and the ready market from nearby ranchers, I leased 100 acres immediately. Zero regrets.", stars: 5 },
              { name: "Grace N.", location: "Nakuru", activity: "Agroforestry", quote: "The carbon credit angle is what got me. I'm planting trees that will generate income for the next 30 years. Generational wealth is the right word for this.", stars: 5 },
              { name: "Samuel M.", location: "Nairobi", activity: "Camel Ranching", quote: "Camel milk is selling at KSh 180/litre in Nairobi health stores. My 20 camels on 150 acres are generating more than my city salary. I'm expanding next year.", stars: 5 },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex mb-3">
                  {Array.from({ length: t.stars }).map((_, s) => (
                    <span key={s} className="text-accent text-lg">★</span>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed italic mb-5">"{t.quote}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display font-bold text-foreground text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.location}</p>
                  </div>
                  <span className="rounded-full bg-sage px-3 py-0.5 text-xs font-semibold text-sage-dark font-display">{t.activity}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Teaser */}
      <section className="py-20 bg-muted">
        <div className="container">
          <SectionHeading tag="Insights" title="From Our Blog" description="Expert insights on arid-land agriculture, investment opportunities, and success stories." />
          <div className="grid gap-6 md:grid-cols-3">
            {blogPreviews.map((post, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-xl bg-card p-6 shadow-sm border border-border hover:shadow-lg transition-shadow"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-primary font-display">{post.category}</span>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors">{post.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
                <Link to="/blog" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline font-display">
                  Read More →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-earth-gradient">
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl font-bold text-primary-foreground md:text-5xl">
              Ready to Invest in Your Future?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/80">
              Join 25+ investors who book site visits every month. Secure your paddock in Kitui East's most promising agricultural frontier.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/contact">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-display font-bold text-base px-10">
                  Book Site Visit
                </Button>
              </Link>
              <a href="tel:0717035459">
                <Button size="lg" variant="outline" className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 font-display font-semibold text-base px-10">
                  Call: 0717 035 459
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
