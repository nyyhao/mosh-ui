import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PATTERN_DOCS, getPatternDoc } from '../../_docs/registry';
import { DocPage, DocHeader, PrevNext } from '../../_docs/DocPage';
import { PatternFrame } from '../../_docs/PatternFrame';
import { highlightTsx } from '../../_docs/highlight';
import { Poster } from '../../_docs/patterns/poster';
import { Share } from '../../_docs/patterns/share';
import { readPatternSource } from '../../_docs/source';
export const dynamicParams = false;
export function generateStaticParams() {
  return PATTERN_DOCS.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const doc = getPatternDoc((await params).slug);
  return { title: doc?.name, description: doc?.description };
}
export default async function Pattern({ params }: Props) {
  const { slug } = await params;
  const doc = getPatternDoc(slug);
  if (!doc) notFound();
  const code = (await readPatternSource(doc.slug)).replaceAll('@/components/mosh/', '@nyyhao/mosh-ui/');
  return (
    <DocPage>
      <DocHeader kicker="Patterns" title={doc.name} lead={doc.description} />
      <PatternFrame code={code} html={highlightTsx(code)} ground={doc.ground} minHeight={doc.minHeight}>
        {slug === 'poster' ? <Poster /> : <Share />}
      </PatternFrame>
      <div className="mt-8 flex flex-wrap gap-3">
        {doc.components.map((name) => (
          <Link
            className="mosh-focus rounded-full bg-mosh-fg/10 px-4 py-2 text-sm font-bold hover:bg-mosh-fg/20"
            key={name}
            href={name === 'ground' ? '/mosh/foundations/grounds' : `/mosh/components/${name}`}
          >
            {name}
          </Link>
        ))}
      </div>
      <PrevNext href={`/mosh/patterns/${slug}`} />
    </DocPage>
  );
}
