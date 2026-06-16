import { Link, useLocation } from "react-router";
import {
  APP_URL,
  getDocPage,
  GUIDE_NAV,
  MAIN_NAV,
  type DocSection,
} from "../lib/navigation";

function NavLink({ slug, label }: { slug: string; label: string }) {
  const { pathname } = useLocation();
  const active =
    slug === "/" ? pathname === "/" : pathname === slug;

  return (
    <Link
      to={slug}
      className={`docs-nav-link ${active ? "docs-nav-link-active" : ""}`}
    >
      {label}
    </Link>
  );
}

function TableOfContents({ sections }: { sections: DocSection[] }) {
  return (
    <nav aria-label="On this page" className="sticky top-20">
      <div className="pixel-sans mb-3 text-xs tracking-widest text-white/35 uppercase">
        On this page
      </div>
      <ul className="space-y-0.5">
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} className="docs-toc-link">
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function DocsFooter() {
  return (
    <footer className="mt-16 border-t border-[#1f1f1f] pt-8 pb-12">
      <div className="pixel-sans text-xs text-white/35">
        <div className="mb-4 flex flex-wrap gap-x-6 gap-y-2">
          <a
            href={APP_URL}
            className="transition-colors hover:text-white/60"
            target="_blank"
            rel="noopener noreferrer"
          >
            autonaisol.xyz
          </a>
          <a
            href="https://x.com/autonai_sol"
            className="transition-colors hover:text-white/60"
            target="_blank"
            rel="noopener noreferrer"
          >
            @autonai_sol
          </a>
          <a
            href="https://t.me/autonia_sol"
            className="transition-colors hover:text-white/60"
            target="_blank"
            rel="noopener noreferrer"
          >
            Telegram
          </a>
        </div>
        <p>Auton — the derivatives layer for decentralized compute.</p>
      </div>
    </footer>
  );
}

export function DocsShell({
  children,
  title,
  sections,
}: {
  children: React.ReactNode;
  title: string;
  sections: DocSection[];
}) {
  const { pathname } = useLocation();
  const page = getDocPage(pathname);

  return (
    <div className="min-h-screen bg-black">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-[#1f1f1f] bg-black/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 md:px-6">
          <Link to="/" className="pixel-serif-logo text-lg text-white">
            AUTON
          </Link>
          <a
            href={APP_URL}
            className="pixel-sans text-sm text-white/55 transition-colors hover:text-white"
            target="_blank"
            rel="noopener noreferrer"
          >
            App
          </a>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-0 px-4 md:px-6">
        <aside className="hidden w-56 shrink-0 border-r border-[#1f1f1f] py-8 pr-6 lg:block xl:w-60">
          <nav aria-label="Docs" className="sticky top-20 space-y-0.5">
            {MAIN_NAV.map((item) => (
              <NavLink key={item.slug} slug={item.slug} label={item.navLabel} />
            ))}

            <div className="pt-4">
              {GUIDE_NAV.map((item) => (
                <NavLink key={item.slug} slug={item.slug} label={item.navLabel} />
              ))}
            </div>
          </nav>
        </aside>

        <main
          id="main-content"
          className="min-w-0 flex-1 py-8 md:px-8 lg:px-10 xl:px-14"
        >
          <article>
            <header className="mb-8">
              <p className="pixel-sans mb-2 text-xs text-white/35 lg:hidden">
                {page?.navLabel}
              </p>
              <h1 className="pixel-serif text-2xl text-white md:text-3xl">
                {title}
              </h1>
            </header>

            <div className="docs-prose">{children}</div>

            <DocsFooter />
          </article>
        </main>

        <aside className="hidden w-48 shrink-0 py-8 pl-6 xl:block">
          <TableOfContents sections={sections} />
        </aside>
      </div>
    </div>
  );
}
