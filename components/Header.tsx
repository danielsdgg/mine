import Image from "next/image";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <a href="#" className="flex items-center gap-3 font-semibold tracking-tight">
          <Image
            src="/daniel.jpg"
            alt="Daniel Gathigi Muiruri"
            width={36}
            height={36}
            className="h-9 w-9 rounded-full border border-border object-cover"
          />
          <span className="hidden sm:inline">Daniel Gathigi Muiruri</span>
        </a>
        <nav className="flex gap-4 text-sm text-muted sm:gap-6">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}