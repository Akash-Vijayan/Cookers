import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageIntroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: ReactNode;
  description: string;
}

export default function PageIntro({ breadcrumbs, eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="border-b border-border bg-stats-bg/75 pb-10 pt-28 sm:pb-12 sm:pt-32 lg:pt-36">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
          {breadcrumbs.map((item, index) => (
            <span key={item.label} className="inline-flex items-center gap-2">
              {index > 0 && <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-brass/70" />}
              {item.href ? (
                <Link href={item.href} className="inline-flex py-1.5 hover:text-carmine">{item.label}</Link>
              ) : (
                <span aria-current="page" className="font-medium text-foreground">{item.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="mt-7 grid gap-5 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-end md:gap-10">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold text-carmine">
              <span aria-hidden="true" className="h-px w-7 bg-carmine" />
              {eyebrow}
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-foreground">{title}</h1>
          </div>
          <p className="max-w-xl border-l border-brass/50 pl-4 text-sm leading-relaxed text-foreground/70">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}