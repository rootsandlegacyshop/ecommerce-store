import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag, Heart } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import Layout from "@/components/Layout";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-serif mb-4">Product not found</h1>
          <Button asChild variant="outline">
            <Link to="/shop">Back to Shop</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const relatedProducts = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);
  const poemLines = product.poem.split("\n");

  return (
    <Layout>
      <section className="py-8 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Shop
          </Link>

          <div className="grid md:grid-cols-2 gap-10 md:gap-16">
            {/* Image */}
            <div className="rounded-xl overflow-hidden bg-card">
              <img
                src={product.image}
                alt={product.name}
                className="w-full aspect-square object-cover"
              />
            </div>

            {/* Details */}
            <div className="space-y-6">
              <div>
                <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">{product.category}</p>
                <h1 className="text-3xl md:text-4xl font-serif">{product.name}</h1>
                <p className="text-2xl font-medium mt-3">${product.price}</p>
              </div>

              <p className="text-muted-foreground leading-relaxed">{product.description}</p>

              <div className="flex gap-3">
                <Button size="lg" className="flex-1" onClick={() => addToCart(product)}>
                  <ShoppingBag className="h-4 w-4 mr-2" /> Add to Cart
                </Button>
                <Button variant="outline" size="lg" className="px-4">
                  <Heart className="h-5 w-5" />
                </Button>
              </div>

              {/* Poem Section */}
              <div className="bg-card rounded-xl p-8 space-y-4 mt-8">
                <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">The Poem Behind the Product</p>
                <h3 className="text-3xl font-serif">{product.poemTitle}</h3>
                <div className="space-y-2">
                  {poemLines.map((line, i) => (
                    <p key={i} className="text-muted-foreground leading-relaxed">
                      <span className="text-foreground font-serif font-semibold text-lg">{line.charAt(0)}</span>
                      {line.slice(1)}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-20">
              <h2 className="text-2xl font-serif mb-8">You May Also Love</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default ProductDetail;
