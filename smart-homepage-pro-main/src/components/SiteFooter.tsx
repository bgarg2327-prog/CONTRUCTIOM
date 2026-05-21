import { Link } from "react-router-dom";
import { Phone, MapPin } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";

export const SiteFooter = () => {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="container mx-auto grid gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
        <div>
          <div className="text-lg font-extrabold text-primary">TANISHQ STEELS</div>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            Best quality steel & cement supplier serving builders and contractors across Hisar.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">Quick Links</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-foreground">Home</Link></li>
            <li><Link to="/products" className="hover:text-foreground">Products</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">Contact</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-accent" />
              <a href={`tel:${PHONE_TEL}`} className="hover:text-foreground">{PHONE_DISPLAY}</a>
            </li>
            <li className="flex items-start gap-2 text-left">
              <MapPin className="mt-0.5 text-accent w-[18px] h-[18px]" />
              <span>Shop No. 417, Loha Mandi, Hisar, Haryana 125001</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Tanishq Steels. All rights reserved.
      </div>
    </footer>
  );
};
