import Image from "next/image";

const tones = ["#013d5a", "#012c42", "#01344d", "#56704f", "#465c68", "#8a5a2b"];

export function toneFor(text: string) {
  let hash = 0;
  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return tones[hash % tones.length];
}

/** Fills its parent. Photographs are cropped around `focus` (a CSS object-position); logos are contained over a blurred copy of themselves. */
export function CampusMedia({ src, alt = "", fit = "cover", focus, sizes, priority = false, label }: {
  src?: string; alt?: string; fit?: "cover" | "contain"; focus?: string; sizes: string; priority?: boolean; label?: string;
}) {
  if (!src) {
    return <div className="campus-placeholder" style={{ "--tone": toneFor(label ?? "campus") } as React.CSSProperties} role="img" aria-label={alt || label}>
      <span aria-hidden="true">{(label ?? "").trim().charAt(0)}</span>
    </div>;
  }
  if (fit === "contain") {
    return <div className="campus-media-contain">
      <Image className="campus-media-backdrop" src={src} alt="" fill sizes="20vw" aria-hidden="true" />
      <Image className="campus-media-logo" src={src} alt={alt} fill sizes={sizes} priority={priority} />
    </div>;
  }
  return <Image className="campus-media-cover" src={src} alt={alt} fill sizes={sizes} priority={priority} style={focus ? { objectPosition: focus } : undefined} />;
}

const statusTones: Record<string, string> = {
  Announced: "go", "Past edition": "past", Recurring: "info", "Annual festival": "gold",
  "Student-led": "go", "Institute programme": "info", "Institute service": "info", "Community NGO": "gold",
};

export function StatusBadge({ status }: { status: string }) {
  return <span className="campus-status" data-tone={statusTones[status] ?? "neutral"}>{status}</span>;
}
