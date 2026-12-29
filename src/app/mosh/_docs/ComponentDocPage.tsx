import type { ComponentType } from 'react';
import { CopyCodeButton } from './CodeBlock';
import { DocHeader, DocPage, DocSection, KeyboardTable, NotesGrid, PrevNext, PropsTables } from './DocPage';
import { highlightTsx } from './highlight';
import { Preview } from './Preview';
import type { ComponentDoc } from './registry';
export type RenderedExample = {
  name: string;
  title: string;
  description?: string;
  ground?: ComponentDoc['examples'][number]['ground'];
  layout?: ComponentDoc['examples'][number]['layout'];
  minHeight?: number;
  code: string;
  Component: ComponentType | null;
};
const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
export function ComponentDocPage({
  doc,
  examples,
  Playground,
}: {
  doc: ComponentDoc;
  examples: RenderedExample[];
  Playground?: ComponentType | null;
}) {
  const importLine = `import { ${doc.exports.filter((name) => /^[A-Z]/.test(name) && !/^[A-Z_]+$/.test(name)).join(', ')} } from '@nyyhao/mosh-ui/${doc.file}';`;
  const toc = [
    ...(Playground ? [{ id: 'playground', title: 'Playground' }] : []),
    { id: 'examples', title: 'Examples' },
    ...examples.map((example) => ({ id: slugify(example.title), title: example.title, depth: 2 as const })),
    ...(doc.api?.length ? [{ id: 'api', title: 'API' }] : []),
    ...(doc.keyboard?.length ? [{ id: 'keyboard', title: 'Keyboard' }] : []),
    ...(doc.notes?.length ? [{ id: 'guidance', title: 'Guidance' }] : []),
  ];
  return (
    <DocPage toc={toc}>
      <DocHeader kicker={doc.category} title={doc.name} lead={doc.description}>
        <span className="flex max-w-full items-center gap-1 rounded-full bg-mosh-fg/8 py-1 pl-4 pr-1 ring-1 ring-inset ring-mosh-line">
          <code className="!bg-transparent !p-0 truncate font-mono text-[12.5px] !text-mosh-muted">
            {importLine}
          </code>
          <CopyCodeButton code={importLine} label="Copy import" className="h-7 shrink-0" />
        </span>
        {doc.primitive ? (
          <span className="rounded-full px-3 py-1.5 text-[11px] font-bold text-mosh-faint ring-1 ring-inset ring-mosh-line">
            Built on <span className="text-mosh-muted">{doc.primitive}</span>
          </span>
        ) : null}
        <span className="rounded-full px-3 py-1.5 text-[11px] font-bold text-mosh-faint ring-1 ring-inset ring-mosh-line">
          {doc.client ? 'Client component' : 'Works in server components'}
        </span>
      </DocHeader>

      {Playground ? (
        <DocSection
          id="playground"
          title="Playground"
          lead="Change the props and the ground; the JSX below follows."
        >
          <Playground />
        </DocSection>
      ) : null}

      <DocSection id="examples" title="Examples" className={Playground ? 'mt-20' : undefined}>
        {examples.map((example) => (
          <Preview
            key={example.name}
            id={slugify(example.title)}
            title={example.title}
            description={example.description}
            ground={example.ground}
            layout={example.layout}
            minHeight={example.minHeight}
            code={example.code}
            html={highlightTsx(example.code)}
          >
            {example.Component ? (
              <example.Component />
            ) : (
              <p className="text-[13px] font-semibold text-mosh-faint">
                Example {example.name} is missing from examples/{doc.slug}.tsx
              </p>
            )}
          </Preview>
        ))}
      </DocSection>

      {doc.api?.length ? (
        <DocSection id="api" title="API" className="mt-20">
          <PropsTables api={doc.api} />
        </DocSection>
      ) : null}

      {doc.keyboard?.length ? (
        <DocSection id="keyboard" title="Keyboard" className="mt-20">
          <KeyboardTable rows={doc.keyboard} />
        </DocSection>
      ) : null}

      {doc.notes?.length ? (
        <DocSection id="guidance" title="Guidance" className="mt-20">
          <NotesGrid notes={doc.notes} />
        </DocSection>
      ) : null}

      <PrevNext href={`/mosh/components/${doc.slug}`} />
    </DocPage>
  );
}
