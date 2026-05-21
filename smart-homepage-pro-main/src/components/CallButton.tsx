import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { PHONE_TEL } from "@/lib/contact";

interface CallButtonProps {
  label?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
}

export const CallButton = ({
  label = "Call Now",
  className,
  size = "md",
  showIcon = false,
}: CallButtonProps) => {
  const sizeCls =
    size === "sm"
      ? "px-4 py-2 text-sm"
      : size === "lg"
      ? "px-7 py-3.5 text-base"
      : "px-5 py-2.5 text-sm";

  return (
    <a
      href={`tel:${PHONE_TEL}`}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-accent font-semibold text-accent-foreground shadow-sm transition hover:opacity-90 active:scale-[0.98]",
        sizeCls,
        className
      )}
      aria-label={`Call ${PHONE_TEL}`}
    >
      {showIcon && <Phone className="h-4 w-4" />}
      {label}
    </a>
  );
};
