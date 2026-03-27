import { Heart, Feather, Gift, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";

const values = [
  { icon: Heart, title: "Love First", text: "Every product starts with a feeling — the love we carry for the people who shaped us." },
  { icon: Feather, title: "Poetry as Language", text: "We believe poetry is the most honest way to say what matters. Each product carries original verse." },
  { icon: Gift, title: "Gifts with Meaning", text: "We don't sell things. We sell moments of connection — wrapped, printed, and ready to give." },
  { icon: BookOpen, title: "Stories That Last", text: "From acronym poems to heartfelt messages, our words are designed to be kept forever." },
];

const OurStory = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Our Story</p>
            <h1 className="text-4xl md:text-6xl font-serif leading-tight">
              It started with a poem for Mom
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              MotherVerse began the way most meaningful things do — quietly, personally, and from the heart.
            </p>
          </div>
        </div>
      </section>

      {/* Story Content */}
      <section className="pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto space-y-8 text-muted-foreground leading-relaxed">
            <p>
              One day, while searching for the right words to write in a Mother's Day card, the founder of MotherVerse did something different. Instead of borrowing someone else's words, they wrote their own — a simple acronym poem using the word MOM.
            </p>
            <p className="text-foreground font-serif text-xl italic text-center py-4">
              "M — My first heartbeat, my forever home<br />
              O — Only love like yours could shape my soul<br />
              M — Memories woven into who I am"
            </p>
            <p>
              That poem was the beginning. It was handwritten on a card and given to a mother who wept reading it. The reaction was proof of something powerful: when words are personal, they become gifts themselves.
            </p>
            <p>
              The idea grew. What if those words could live on more than just paper? What if they could be printed on tote bags, embroidered on hoodies, framed as art prints? What if every word could be worn, displayed, and given as a reminder of the people who mean the most?
            </p>
            <p>
              MotherVerse was born from that vision — a brand that believes in the power of intentional language. Just as a motherland holds everything within it, MotherVerse is a universe of love, family, and stories expressed through poetry and thoughtful gifts.
            </p>
            <p>
              Today, we create products featuring acronym poems for mothers, fathers, grandparents, and loved ones. Each piece is designed to carry a message that speaks louder than any price tag — that you are seen, you are honored, and you are loved.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif text-center mb-12">What We Believe</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div key={i} className="text-center space-y-4 p-6">
                <v.icon className="h-8 w-8 mx-auto text-primary" />
                <h3 className="font-serif text-lg">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif mb-4">Ready to give the gift of words?</h2>
          <p className="text-muted-foreground mb-8">Explore our collection and find the perfect message for someone you love.</p>
          <Button asChild size="lg">
            <Link to="/shop">Shop Now</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default OurStory;
