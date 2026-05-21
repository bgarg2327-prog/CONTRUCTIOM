import { CallButton } from "./CallButton";

interface ProductCardProps {
  name: string;
  image: string;
  description?: string;
  features?: string[];
  variant?: "compact" | "detailed";
}

export const ProductCard = ({
  name,
  image,
  description,
  features,
  variant = "compact",
}: ProductCardProps) => {
  if (variant === "compact") {
    return (
      <div className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:shadow-md">
        <div className="aspect-[4/5] w-full overflow-hidden">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-background/95 p-3 text-center shadow-md backdrop-blur">
          <div className="text-sm font-bold text-foreground">{name}</div>
          <a
            href="tel:+919896455595"
            className="mt-0.5 inline-block text-xs font-semibold text-primary hover:underline"
          >
            Call to Owner
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:shadow-md">
      <div className="aspect-[4/3] w-full overflow-hidden">
        <img src={image} alt={name} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-slate-950">{name}</h3>
        {description && (
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        )}
        {features && features.length > 0 && (
          <ul className="mt-3 space-y-1.5 text-sm text-foreground/80">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-left">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
                {f}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-5 pt-2">
          <CallButton size="sm" showIcon />
        </div>
      </div>
    </div>
  );
};
