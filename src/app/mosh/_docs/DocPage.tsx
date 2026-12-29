import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from '@/components/mosh/icons';
import { cn } from '@/lib/utils';
import { OnThisPage, type TocItem } from './OnThisPage';
import { getReadingOrder, type ApiDoc } from './registry';
export function DocPage({ children, toc }: { children: ReactNode; toc?: TocItem[] }) {
  return (
    <div className="flex w-full gap-10 px-4 pb-28 pt-8 sm:px-8 sm:pt-12 lg:px-12 xl:pr-8">
      <article className="min-w-0 max-w-[900px] flex-1">{children}</article>
      {toc && toc.length > 1 ? (
        <aside className="sticky top-24 hidden h-fit w-[200px] shrink-0 xl:block">
          <OnThisPage items={toc} />
        </aside>
      ) : null}
    </div>
  );
}
export function DocHeader({
  kicker,
  title,
  lead,
  children,
}: {
  kicker: string;
  title: string;
  lead: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="pb-10">
      <p className="mosh-kicker text-mosh-accent-text">{kicker}</p>
      <h1 className="mosh-display mt-4 text-balance text-[clamp(44px,8vw,76px)] text-white">{title}</h1>
      <p className="mt-5 max-w-[62ch] text-pretty text-[17px] leading-[1.55] text-mosh-muted sm:text-[18px]">
        {lead}
      </p>
      {children ? <div className="mt-7 flex flex-wrap items-center gap-2">{children}</div> : null}
    </header>
  );
}
export function DocSection({
  id,
  title,
  lead,
  children,
  className,
}: {
  id: string;
  title: string;
  lead?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={cn('border-t border-mosh-line pt-12 [&+&]:mt-16', className)}>
      <h2 id={id} className="mosh-display text-[34px] text-white sm:text-[40px]">
        {title}
      </h2>
      {lead ? <p className="mt-3 max-w-[64ch] text-[15.5px] leading-relaxed text-mosh-muted">{lead}</p> : null}
      <div className="mt-8">{children}</div>
    </section>
  );
}
export function PropsTables({ api }: { api: ApiDoc[] }) {
  return (
    <div className="flex flex-col gap-10">
      {api.map((entry) => (
        <div key={entry.name}>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="font-mono text-[15px] font-bold text-white">{entry.name}</h3>
            {entry.extends ? (
              <p className="text-[12.5px] font-semibold text-mosh-faint">
                Other props go to <code>{entry.extends}</code>
              </p>
            ) : null}
          </div>
          {entry.description ? (
            <p className="mt-2 max-w-[64ch] text-[14.5px] leading-relaxed text-mosh-muted">{entry.description}</p>
          ) : null}
          {entry.props.length ? (
            <div
              tabIndex={0}
              aria-label={`${entry.name} props`}
              className="mosh-scroll mosh-focus-inset mt-4 overflow-x-auto rounded-[20px] ring-1 ring-inset ring-mosh-line"
              data-lenis-prevent
            >
              <table className="w-full min-w-[640px] border-collapse text-left text-[13.5px]">
                <thead>
                  <tr className="border-b border-mosh-line text-mosh-faint">
                    <th
                      scope="col"
                      className="w-[22%] px-4 py-3 text-[10.5px] font-extrabold uppercase tracking-[0.12em]"
                    >
                      Prop
                    </th>
                    <th
                      scope="col"
                      className="w-[34%] px-4 py-3 text-[10.5px] font-extrabold uppercase tracking-[0.12em]"
                    >
                      Type
                    </th>
                    <th scope="col" className="px-4 py-3 text-[10.5px] font-extrabold uppercase tracking-[0.12em]">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {entry.props.map((prop) => (
                    <tr key={prop.name} className="border-b border-mosh-line align-top last:border-0">
                      <th scope="row" className="px-4 py-3.5 font-mono text-[13px] font-bold text-white">
                        {prop.name}
                        {prop.required ? (
                          <span className="ml-1 text-mosh-pink" aria-label="required">
                            *
                          </span>
                        ) : null}
                      </th>
                      <td className="px-4 py-3.5">
                        <code className="!whitespace-normal !bg-transparent !p-0 font-mono text-[12.5px] leading-relaxed !text-mosh-blush">
                          {prop.type}
                        </code>
                        {prop.default ? (
                          <span className="mt-1.5 block text-[12px] font-semibold text-mosh-faint">
                            Default <code className="!text-[11.5px]">{prop.default}</code>
                          </span>
                        ) : null}
                      </td>
                      <td className="px-4 py-3.5 leading-relaxed text-mosh-muted">{prop.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
export function KeyboardTable({
  rows,
}: {
  rows: {
    keys: string[];
    action: string;
  }[];
}) {
  return (
    <ul className="overflow-hidden rounded-[20px] ring-1 ring-inset ring-mosh-line">
      {rows.map((row) => (
        <li
          key={row.keys.join('+') + row.action}
          className="flex items-center gap-4 border-b border-mosh-line px-4 py-3 last:border-0"
        >
          <span className="flex w-[180px] shrink-0 flex-wrap items-center gap-1">
            {row.keys.map((key) => (
              <kbd
                key={key}
                className="inline-flex h-6 min-w-6 items-center justify-center rounded-[7px] bg-mosh-fg/10 px-2 text-[12px] font-bold text-white shadow-[inset_0_-1.5px_0_var(--mosh-line-strong)]"
              >
                {key}
              </kbd>
            ))}
          </span>
          <span className="text-[14px] text-mosh-muted">{row.action}</span>
        </li>
      ))}
    </ul>
  );
}
export function NotesGrid({
  notes,
}: {
  notes: {
    title: string;
    items: string[];
  }[];
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {notes.map((note) => (
        <div
          key={note.title}
          className="rounded-[24px] bg-mosh-raised p-6 ring-1 ring-inset ring-mosh-raised-line"
        >
          <h3 className="mosh-kicker text-mosh-accent-text">{note.title}</h3>
          <ul className="mt-4 flex flex-col gap-3">
            {note.items.map((item) => (
              <li key={item} className="flex gap-3 text-[14.5px] leading-relaxed text-mosh-muted">
                <span aria-hidden className="mt-[0.62em] size-1.5 shrink-0 rounded-full bg-mosh-pink" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
export function PrevNext({ href }: { href: string }) {
  const order = getReadingOrder();
  const index = order.findIndex((item) => item.href === href);
  const prev = index > 0 ? order[index - 1] : null;
  const next = index >= 0 && index < order.length - 1 ? order[index + 1] : null;
  return (
    <nav
      aria-label="Previous and next page"
      className="mt-20 grid gap-3 border-t border-mosh-line pt-8 sm:grid-cols-2"
    >
      {prev ? (
        <Link
          href={prev.href}
          className="mosh-focus mosh-press group flex flex-col rounded-[22px] bg-mosh-raised p-5 ring-1 ring-inset ring-mosh-raised-line hover:ring-mosh-line-strong"
        >
          <span className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.1em] text-mosh-faint">
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
            Previous
          </span>
          <span className="mt-2 text-[17px] font-extrabold text-white">{prev.title}</span>
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
      {next ? (
        <Link
          href={next.href}
          className="mosh-focus mosh-press group flex flex-col items-end rounded-[22px] bg-mosh-raised p-5 text-right ring-1 ring-inset ring-mosh-raised-line hover:ring-mosh-line-strong"
        >
          <span className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.1em] text-mosh-faint">
            Next
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="mt-2 text-[17px] font-extrabold text-white">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  );
}
