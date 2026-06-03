import { siteConfig } from "@/data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-charcoal">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-mono text-2xl font-bold tracking-tight">
              SS<span className="text-electric">.</span>
            </p>
            <p className="mt-4 max-w-xs text-sm text-muted">
              Building immersive digital experiences at the intersection of code and design.
            </p>
          </div>

          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-electric">
              Connect
            </p>
            <ul className="space-y-2">
              {Object.entries(siteConfig.social).map(([key, url]) => (
                <li key={key}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted capitalize transition-colors hover:text-foreground"
                    data-cursor="pointer"
                  >
                    {key}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-electric">
              Status
            </p>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              <span className="font-mono text-sm text-muted">Available for projects</span>
            </div>
            <p className="mt-4 font-mono text-xs text-muted">{siteConfig.location}</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="font-mono text-xs text-muted">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-muted">
            Crafted with Next.js · Three.js · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
