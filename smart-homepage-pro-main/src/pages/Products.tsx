import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProductCard } from "@/components/ProductCard";
import { CallButton } from "@/components/CallButton";

import jindal from "@/assets/product-jindal.jpg";
const kay2 = "https://5.imimg.com/data5/SELLER/Default/2023/9/343648627/XB/HM/UR/126713364/new-product.jpeg";
const cement = "https://cdn.zeebiz.com/hindi/sites/default/files/2026/04/27/270672-ultratech-cement1200x675-2.png";
const everest = "https://images.jdmagicbox.com/quickquotes/images_main/everest-10-ft-cement-roofing-sheet-2217830651-3wzrsjsn.jpg";
const tata = "https://5.imimg.com/data5/SELLER/Default/2023/11/358227751/PU/PG/NG/157864425/shree-jung-rodhak-cement.webp";

const wire = "https://5.imimg.com/data5/SELLER/Default/2023/11/358227751/PU/PG/NG/157864425/shree-jung-rodhak-cement.webp";
import angles from "@/assets/product-angles.jpg";

const products = [
  {
    name: "Rashmi BOF TMT",
    image: jindal,
    description: "Premium TMT rebar engineered for high strength and durability.",
    features: ["Fe 550SD grade", "Better bonding", "Anti-corrosive"],
  },
  {
    name: "JSW Cement",
    image: kay2,
    description: "High-strength TMT bars with consistent ribbing for superior load-bearing.",
    features: ["Fe 500D / 550D", "Earthquake resistant", "BIS certified"],
  },
  {
    name: "UltraTech Cement",
    image: cement,
    description: "India's largest cement brand — PPC and OPC grades available.",
    features: ["PPC / OPC 43 / OPC 53", "Long shelf life", "Genuine packaging"],
  },
  {
    name: "Everest Sheets",
    image: everest,
    description: "Durable corrugated roofing sheets for industrial and residential use.",
    features: ["Weather resistant", "Cheapest Prices", "Easy installation"],
  },
  {
    name: "Jindal TMX 550XD (A Jindal Group Product)",
    image: tata,
    description: "Trusted TMX rebar from Tata Steel for dependable construction.",
    features: ["Fe 500D / 550D", "Uniform diameter", "Pan-India trusted"],
  },
  {
    name: "GI Binding Wire",
    image: wire,
    description: "Galvanized binding wire for tying rebar and general construction use.",
    features: ["18 / 20 / 22 gauge", "All Grades Available", "High tensile"],
  },
  {
    name: "MS Angles & Channels",
    image: angles,
    description: "One of India's top three largest and most cost-efficient cement producers. ",
    features: ["Cheapest Prices", "IS 2062 grade", "Cut to length"],
  },
];

const Products = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <section className="container mx-auto px-4 py-10 md:px-6 md:py-14">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Our Products
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Genuine, certified construction materials from India's most trusted brands —
            delivered across Hisar with the best prices.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard
                key={p.name}
                name={p.name}
                image={p.image}
                description={p.description}
                features={p.features}
                variant="detailed"
              />
            ))}
          </div>
        </section>

        <section className="bg-primary text-primary-foreground">
          <div className="container mx-auto flex flex-col items-center gap-4 px-4 py-12 text-center md:px-6">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Need a custom quote?
            </h2>
            <p className="max-w-xl text-primary-foreground/85">
              Speak to the owner directly for the best price and fastest delivery.
            </p>
            <CallButton size="lg" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Products;
