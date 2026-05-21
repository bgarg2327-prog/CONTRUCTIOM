import { ShieldCheck, BadgeIndianRupee, Truck, Lightbulb, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CallButton } from "@/components/CallButton";
import { ProductCard } from "@/components/ProductCard";
import { QuoteForm } from "@/components/QuoteForm";

import heroRebar from "@/assets/hero-rebar.jpg";
import jindal from "@/assets/product-jindal.jpg";
const kay2 = "https://5.imimg.com/data5/SELLER/Default/2023/9/343648627/XB/HM/UR/126713364/new-product.jpeg";
const cement = "https://cdn.zeebiz.com/hindi/sites/default/files/2026/04/27/270672-ultratech-cement1200x675-2.png";
const everest = "https://images.jdmagicbox.com/quickquotes/images_main/everest-10-ft-cement-roofing-sheet-2217830651-3wzrsjsn.jpg";
import worker from "@/assets/worker-sunset.jpg";

const trustItems = [
  { icon: ShieldCheck, label: "Genuine Products" },
  { icon: BadgeIndianRupee, label: "Competitive Pricing" },
  { icon: Truck, label: "Fast Delivery" },
  { icon: Lightbulb, label: "Expert Advice" },
];

const homeProducts = [
  { name: "Rashmi BOF TMT", image: jindal },
  { name: "JSW Cement", image: kay2 },
  { name: "UltraTech Cement", image: cement },
  { name: "Everest Sheets", image: everest },
];

const Index = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="container mx-auto px-4 py-10 md:px-6 md:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl">
                Best Quality Steel<br />
                & Cement Supplier<br />
                in Hisar
              </h1>
              <p className="mt-5 max-w-md text-sm text-muted-foreground sm:text-base">
                Get Best Prices Instantly — Call or WhatsApp Now for high-grade structural materials delivered to your site.
              </p>
              <div className="mt-7">
                <CallButton size="lg" />
              </div>
            </div>
            <div className="order-first lg:order-none">
              <img
                src={heroRebar}
                alt="Stacks of high-quality steel rebar in warehouse"
                width={1024}
                height={768}
                className="h-auto w-full rounded-2xl object-cover shadow-lg"
              />
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-y border-border py-10">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-center text-base font-bold text-foreground sm:text-lg">
              Trusted By Builders & Contractors in Hisar
            </h2>
            <div className="mt-7 grid grid-cols-2 gap-6 md:grid-cols-4">
              {trustItems.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center text-center">
                  <Icon className="h-8 w-8 text-primary" strokeWidth={1.75} />
                  <div className="mt-3 text-sm font-semibold text-foreground">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Premium Construction Materials */}
        <section className="container mx-auto px-4 py-14 md:px-6 md:py-20">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Premium Construction<br className="sm:hidden" /> Materials
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homeProducts.map((p) => (
              <ProductCard key={p.name} name={p.name} image={p.image} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm transition hover:opacity-90"
            >
              View All Products
            </Link>
          </div>
        </section>

        {/* Featured product banner */}
        <section className="bg-primary text-primary-foreground">
          <div className="container mx-auto grid gap-8 px-4 py-12 md:grid-cols-2 md:items-center md:px-6 md:py-16">
            <img
              src={worker}
              alt="Construction worker on rebar grid at sunset"
              width={800}
              height={800}
              loading="lazy"
              className="h-auto w-full rounded-2xl object-cover shadow-lg"
            />
            <div>
              <h3 className="text-3xl font-extrabold sm:text-4xl">Rashmi BOF TMT</h3>
              <p className="mt-4 text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
                Engineered for High Strength and Extreme Durability. Tanishq Steels is the
                authorized partner for Rashmi Steel in Hisar, ensuring you get factory-fresh
                rebar with legitimate certifications.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm sm:text-base">
                {[
                  "Trusted By Builders & Contractors in Hisar",
                  "Better Bonding with Concrete",
                  "Anti-Corrosive Properties",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Get Best Price */}
        <section className="container mx-auto px-4 py-14 md:px-6 md:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Get Best Price
              </h2>
              <p className="mt-4 max-w-md text-sm text-muted-foreground sm:text-base">
                Send us your construction requirements and get a professional quote within 30 minutes.
              </p>
              <div className="mt-6">
                <CallButton size="lg" />
              </div>
            </div>
            <QuoteForm />
          </div>
        </section>

        {/* Map */}
        <section className="container mx-auto px-4 pb-14 md:px-6 md:pb-20">
          <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
            <iframe
              title="Tanishq Steels location — Loha Mandi, Hisar"
              src="https://www.google.com/maps?q=Loha+Mandi+Hisar+Haryana&output=embed"
              width="100%"
              height="380"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};

export default Index;
