import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-serif text-xl font-semibold mb-3">MotherVerse</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A universe of words that honor the people who shaped us.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium text-sm uppercase tracking-wider mb-4">Shop</h4>
            <ul className="space-y-2">
              {["All Products", "Mom Collection", "Dad Collection", "Cards", "Apparel"].map((item) => (
                <li key={item}>
                  <Link to="/shop" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-medium text-sm uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2">
              {[
                { label: "Our Story", to: "/our-story" },
                { label: "Contact", to: "/contact" },
                { label: "Shipping Policy", to: "/contact" },
                { label: "Returns", to: "/contact" },
                { label: "Privacy Policy", to: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-medium text-sm uppercase tracking-wider mb-4">Stay Connected</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Receive new poems, product drops, and stories of love.
            </p>
            <div className="flex gap-2">
              <Input placeholder="Your email" className="text-sm" />
              <Button size="sm">Join</Button>
            </div>
            <div className="flex gap-4 mt-6">
              {["Instagram", "Facebook", "Pinterest"].map((social) => (
                <a key={social} href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 MotherVerse. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-primary fill-primary" /> and meaningful words
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
