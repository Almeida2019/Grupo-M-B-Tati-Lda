/*
 * DESIGN: Industrial Precision
 * Branded image placeholder — used wherever real photography is not available.
 * Renders an intentional, on-brand block (blueprint grid + icon + label)
 * instead of a broken image, so the layout still reads as premium.
 */
import { ImageIcon, type LucideIcon } from "lucide-react";

interface PlaceholderProps {
  label?: string;
  icon?: LucideIcon;
  className?: string;
  /** "dark" (charcoal) or "light" (off-white) surface */
  tone?: "dark" | "light";
}

export default function Placeholder({
  label = "Imagem",
  icon: Icon = ImageIcon,
  className = "",
  tone = "dark",
}: PlaceholderProps) {
  const isDark = tone === "dark";
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${
        isDark
          ? "bg-[oklch(0.18_0.005_260)] text-white/70"
          : "bg-[oklch(0.93_0.005_60)] text-[oklch(0.35_0.01_260)]"
      } ${className}`}
      role="img"
      aria-label={label}
    >
      <div className="absolute inset-0 texture-grid opacity-70" />
      {/* Corner ticks for a blueprint feel */}
      <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[oklch(0.58_0.21_25)]/60" />
      <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[oklch(0.58_0.21_25)]/60" />
      <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
        <Icon size={32} className="text-[oklch(0.58_0.21_25)]" />
        <span className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[0.2em] uppercase">
          {label}
        </span>
      </div>
    </div>
  );
}
