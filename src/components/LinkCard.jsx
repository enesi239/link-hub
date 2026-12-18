import { useState } from "react";
import { ExternalLink, FileText, Github, Globe, Linkedin } from "lucide-react";

const ICONS = {
  github: Github,
  linkedin: Linkedin,
  globe: Globe,
  file: FileText,
};

export default function LinkCard({ link, delay = 0 }) {
  const [ripples, setRipples] = useState([]);
  const Icon = ICONS[link.icon] ?? Globe;

  // Starts a ripple at the exact point of the tap or click.
  const startRipple = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    setRipples((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random()}`,
        size,
        x: e.clientX - rect.left - size / 2,
        y: e.clientY - rect.top - size / 2,
      },
    ]);
  };

  const removeRipple = (id) =>
    setRipples((prev) => prev.filter((r) => r.id !== id));

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      onPointerDown={startRipple}
      style={{ animationDelay: `${delay}ms` }}
      className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-line bg-raised p-4
        animate-rise motion-reduce:animate-none
        transition duration-200 ease-out
        hover:-translate-y-0.5 hover:border-iris/60 hover:bg-[#222633]
        active:translate-y-0 active:scale-[0.97]
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-iris
        motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          onAnimationEnd={() => removeRipple(r.id)}
          style={{ width: r.size, height: r.size, left: r.x, top: r.y }}
          className="pointer-events-none absolute rounded-full bg-iris animate-ripple motion-reduce:hidden"
        />
      ))}

      <span className="relative flex size-11 shrink-0 items-center justify-center rounded-xl bg-ink text-iris transition duration-200 group-hover:scale-110 group-hover:-rotate-6 motion-reduce:transition-none">
        <Icon size={20} strokeWidth={1.75} />
      </span>

      <span className="relative min-w-0 flex-1">
        <span className="block truncate text-base font-medium text-snow">
          {link.title}
        </span>
        <span className="block truncate text-sm text-mist">
          {link.description}
        </span>
      </span>

      <ExternalLink
        size={18}
        strokeWidth={1.75}
        aria-hidden="true"
        className="relative shrink-0 text-mist transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-iris motion-reduce:transition-none"
      />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
