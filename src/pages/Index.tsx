import { Link } from "react-router-dom";
import { ArrowRight, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";

const featuredProducts = products.slice(0, 4);

const testimonials = [
  {
    text: "I gave my mom the MOM tote bag and she cried. The poem is everything I've always wanted to say but couldn't find the words for.",
    author: "Sarah M.",
    rating: 5,
  },
  {
    text: "MotherVerse understands that gifts should mean something. Every product feels like a love letter. I'm a customer for life.",
    author: "James K.",
    rating: 5,
  },
  {
    text: "The FATHER art print hangs in our living room. My dad sees it every day and I know it reminds him he's appreciated.",
    author: "Priya L.",
    rating: 5,
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img src={heroBg} alt="MotherVerse" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/30" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-xl space-y-6 animate-fade-in">
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground font-medium">
              Welcome to MotherVerse
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-[1.1] text-balance">
              A universe of words that honor the people who shaped us.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
              Poetry, acronyms, and heartfelt messages — turned into meaningful gifts you can hold, wear, and give.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild size="lg">
                <Link to="/shop">Shop the Collection</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/our-story">Our Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-2">Curated with love</p>
              <h2 className="text-3xl md:text-4xl font-serif">Featured Gifts</h2>
            </div>
            <Link
              to="/shop"
              className="text-sm font-medium text-primary flex items-center gap-1 hover:gap-2 transition-all"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product, i) => (
              <div key={product.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 100}ms`, opacity: 0 }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Poem */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Featured Poem</p>
            <h2 className="text-5xl md:text-7xl font-serif font-light tracking-wide">M.O.M.</h2>
            <div className="space-y-4 text-lg md:text-xl leading-relaxed text-muted-foreground">
              <p><span className="text-foreground font-serif text-2xl font-semibold">M</span> — My first heartbeat, my forever home</p>
              <p><span className="text-foreground font-serif text-2xl font-semibold">O</span> — Only love like yours could shape my soul</p>
              <p><span className="text-foreground font-serif text-2xl font-semibold">M</span> — Memories woven into who I am</p>
            </div>
            <Button asChild variant="outline" size="lg">
              <Link to="/shop">Shop MOM Collection</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">The Story</p>
              <h2 className="text-3xl md:text-4xl font-serif leading-tight">
                Where words become gifts and love becomes art
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                MotherVerse was born from a simple act — writing a poem for a mother. That poem turned into an acronym, the acronym turned into a gift, and the gift turned into a brand that celebrates every person who has shaped our lives with love.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Just like a motherland holds everything within it, MotherVerse is a universe of family, gratitude, and stories expressed through poetry and thoughtful gifts.
              </p>
              <Button asChild variant="outline">
                <Link to="/our-story">Read Our Full Story <ArrowRight className="h-4 w-4 ml-1" /></Link>
              </Button>
            </div>
            <div className="bg-card rounded-2xl p-10 md:p-14 text-center space-y-6">
              <Quote className="h-10 w-10 mx-auto text-warm-rose" />
              <blockquote className="text-xl md:text-2xl font-serif italic leading-relaxed">
                "Every person is a universe. Every word is a gift. Every gift is a bridge back to the people who made us who we are."
              </blockquote>
              <p className="text-sm text-muted-foreground">— The MotherVerse Promise</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-2">Love Letters From Our Customers</p>
            <h2 className="text-3xl md:text-4xl font-serif">What They're Saying</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-background rounded-xl p-8 space-y-4 animate-fade-in-up"
                style={{ animationDelay: `${i * 150}ms`, opacity: 0 }}
              >
                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed italic">"{t.text}"</p>
                <p className="text-sm font-medium">— {t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif">Join the MotherVerse</h2>
            <p className="text-muted-foreground">
              Be the first to receive new poems, product drops, and stories of love delivered to your inbox.
            </p>
            <div className="flex gap-2 max-w-md mx-auto">
              <Input placeholder="Enter your email" className="text-base" />
              <Button size="lg">Subscribe</Button>
            </div>
            <p className="text-xs text-muted-foreground">No spam. Just love and words. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
