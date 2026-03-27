import { Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/Layout";

const Contact = () => {
  return (
    <Layout>
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-2">Get in Touch</p>
            <h1 className="text-4xl md:text-5xl font-serif mb-4">We'd Love to Hear From You</h1>
            <p className="text-muted-foreground">
              Whether it's a question, a custom order request, or just a kind word — we're here.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Form */}
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">First Name</label>
                  <Input placeholder="Jane" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Last Name</label>
                  <Input placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Email</label>
                <Input type="email" placeholder="jane@example.com" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Subject</label>
                <Input placeholder="Custom order, question, or just saying hi" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Message</label>
                <Textarea placeholder="Tell us what's on your heart..." rows={5} />
              </div>
              <Button size="lg" className="w-full">Send Message</Button>
            </div>

            {/* Info */}
            <div className="space-y-8">
              <div className="bg-card rounded-xl p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 text-primary mt-1 shrink-0" />
                  <div>
                    <h3 className="font-medium mb-1">Email Us</h3>
                    <p className="text-sm text-muted-foreground">hello@motherverse.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-primary mt-1 shrink-0" />
                  <div>
                    <h3 className="font-medium mb-1">Location</h3>
                    <p className="text-sm text-muted-foreground">Shipping worldwide from the heart</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="h-5 w-5 text-primary mt-1 shrink-0" />
                  <div>
                    <h3 className="font-medium mb-1">Response Time</h3>
                    <p className="text-sm text-muted-foreground">We typically respond within 24 hours</p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl p-8">
                <h3 className="font-serif text-lg mb-4">Frequently Asked</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="font-medium">Shipping</p>
                    <p className="text-muted-foreground">Free shipping on orders over $50. Standard delivery 5-7 business days.</p>
                  </div>
                  <div>
                    <p className="font-medium">Returns</p>
                    <p className="text-muted-foreground">30-day hassle-free returns on all unworn/unused items.</p>
                  </div>
                  <div>
                    <p className="font-medium">Custom Orders</p>
                    <p className="text-muted-foreground">Want a custom poem for someone special? Email us and we'll make it happen.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
