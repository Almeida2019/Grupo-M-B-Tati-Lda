/*
 * DESIGN: Industrial Precision
 * Reusable section header: red rule + eyebrow + title (with optional highlight)
 * and optional lead paragraph. Works on light and dark backgrounds.
 */
interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  lead?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  lead,
  tone = "light",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const centered = align === "center";
  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      <span
        className={`block w-12 h-0.5 bg-[oklch(0.58_0.21_25)] mb-4 ${
          centered ? "mx-auto" : ""
        }`}
      />
      <p
        className={`font-['Barlow'] font-semibold text-sm tracking-[0.3em] uppercase mb-2 ${
          isDark ? "text-[oklch(0.72_0.12_60)]" : "text-[oklch(0.38_0.18_22)]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-['Barlow_Condensed'] font-extrabold leading-none ${
          isDark ? "text-white" : "text-[oklch(0.16_0.005_260)]"
        }`}
        style={{ fontSize: "clamp(2.25rem, 4vw, 3.5rem)" }}
      >
        {title}
        {highlight && (
          <>
            {" "}
            <span className="text-[oklch(0.58_0.21_25)]">{highlight}</span>
          </>
        )}
      </h2>
      {lead && (
        <p
          className={`font-['Source_Sans_3'] text-base leading-relaxed mt-4 max-w-2xl ${
            centered ? "mx-auto" : ""
          } ${isDark ? "text-white/60" : "text-[oklch(0.5_0.01_260)]"}`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
