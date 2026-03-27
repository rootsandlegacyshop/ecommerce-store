import productTote from "@/assets/product-tote.jpg";
import productHoodie from "@/assets/product-hoodie.jpg";
import productCard from "@/assets/product-card.jpg";
import productPrint from "@/assets/product-print.jpg";
import productTshirt from "@/assets/product-tshirt.jpg";
import productHat from "@/assets/product-hat.jpg";

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: "Mom" | "Dad" | "Family" | "Cards" | "Apparel";
  description: string;
  poem: string;
  poemTitle: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: "1",
    name: '"MOM" Acronym Tote Bag',
    price: 32,
    image: productTote,
    category: "Mom",
    description: "A premium canvas tote bag featuring our signature MOM acronym poem. Perfect for everyday use, this bag carries more than just your essentials — it carries love.",
    poemTitle: "M.O.M.",
    poem: "M — My first heartbeat, my forever home\nO — Only love like yours could shape my soul\nM — Memories woven into who I am",
    badge: "Bestseller",
  },
  {
    id: "2",
    name: '"MAMA" Poetry Hoodie',
    price: 58,
    image: productHoodie,
    category: "Apparel",
    description: "Wrapped in warmth and words. This ultra-soft hoodie features our MAMA acronym poem — a wearable love letter to the woman who gave you everything.",
    poemTitle: "M.A.M.A.",
    poem: "M — Making the world softer with your hands\nA — Always there before I even ask\nM — My compass when the world feels lost\nA — A love that asks for nothing back",
  },
  {
    id: "3",
    name: '"MOM" Greeting Card',
    price: 8,
    image: productCard,
    category: "Cards",
    description: "More than a card — a keepsake. Hand-lettered MOM acronym on premium cream cardstock, paired with a heartfelt message inside.",
    poemTitle: "M.O.M.",
    poem: "M — My first heartbeat, my forever home\nO — Only love like yours could shape my soul\nM — Memories woven into who I am",
    badge: "New",
  },
  {
    id: "4",
    name: '"FATHER" Art Print',
    price: 28,
    image: productPrint,
    category: "Dad",
    description: "An elegant typographic art print celebrating fathers. Printed on archival matte paper, this piece turns a wall into a tribute.",
    poemTitle: "F.A.T.H.E.R.",
    poem: "F — Foundation on which I learned to stand\nA — Arms that held the weight so I could fly\nT — Teacher of the lessons books can't hold\nH — Heart that never asked for praise\nE — Every sacrifice made silently\nR — Rock I lean on still",
  },
  {
    id: "5",
    name: '"LOVE" T-Shirt',
    price: 34,
    image: productTshirt,
    category: "Family",
    description: "Wear your heart. This soft cotton tee features our LOVE acronym — a simple word unpacked into something deeply personal.",
    poemTitle: "L.O.V.E.",
    poem: "L — Laughter shared across the kitchen table\nO — Our story, written in small moments\nV — Voices that still echo in my heart\nE — Every day, a choice to show up with grace",
  },
  {
    id: "6",
    name: "MotherVerse Signature Cap",
    price: 26,
    image: productHat,
    category: "Apparel",
    description: "Simple, elegant, meaningful. The MotherVerse signature cap with embroidered logo — for those who carry love quietly.",
    poemTitle: "HOME",
    poem: "H — Hearts that gather without invitation\nO — Old songs hummed while folding laundry\nM — Mornings that smell like belonging\nE — Every door left open, just for you",
  },
  {
    id: "7",
    name: '"GRANDMA" Greeting Card',
    price: 8,
    image: productCard,
    category: "Cards",
    description: "A tribute to grandmothers everywhere. This card holds an acronym poem that says what we sometimes forget to.",
    poemTitle: "G.R.A.N.D.M.A.",
    poem: "G — Grace that fills every room you enter\nR — Recipes that taste like childhood\nA — Arms that always have room for one more\nN — Nurture stitched into everything you do\nD — Devotion that never wavers\nM — Memories I carry like treasures\nA — A love story spanning generations",
  },
  {
    id: "8",
    name: '"FAMILY" Art Print',
    price: 28,
    image: productPrint,
    category: "Family",
    description: "A typographic masterpiece celebrating the bonds that define us. This archival print makes the perfect centerpiece for any home.",
    poemTitle: "F.A.M.I.L.Y.",
    poem: "F — Forever linked by invisible threads\nA — Always a safe place to land\nM — Moments that matter more than things\nI — In each other, we find ourselves\nL — Love that multiplies, never divides\nY — Years of growing, together",
  },
];
