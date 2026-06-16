import { Link } from "react-router";
import { DocsShell } from "./docs-shell";
import { getAdjacentPages, type DocPage } from "../lib/navigation";

export function DocPage({
  page,
  children,
}: {
  page: DocPage;
  children: React.ReactNode;
}) {
  const { prev, next } = getAdjacentPages(page.slug);

  return (
    <DocsShell title={page.title} sections={page.sections}>
      {children}

      {(prev || next) && (
        <nav
          aria-label="Docs pagination"
          className="mt-12 flex items-stretch justify-between gap-4 border-t border-[#1f1f1f] pt-8"
        >
          {prev ? (
            <Link
              to={prev.slug}
              className="group flex flex-col gap-1 rounded-lg border border-[#1f1f1f] px-4 py-3 transition-colors hover:border-white/20 hover:bg-white/[0.02]"
            >
              <span className="pixel-sans text-xs text-white/35">Previous</span>
              <span className="pixel-sans text-sm text-white/70 group-hover:text-white">
                {prev.navLabel}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to={next.slug}
              className="group flex flex-col items-end gap-1 rounded-lg border border-[#1f1f1f] px-4 py-3 text-right transition-colors hover:border-white/20 hover:bg-white/[0.02]"
            >
              <span className="pixel-sans text-xs text-white/35">Next</span>
              <span className="pixel-sans text-sm text-white/70 group-hover:text-white">
                {next.navLabel}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </DocsShell>
  );
}
