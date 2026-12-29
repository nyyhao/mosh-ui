import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ComponentDocPage } from '../../_docs/ComponentDocPage';
import { loadExamples } from '../../_docs/examples/loaders';
import { COMPONENT_DOCS, getComponentDoc } from '../../_docs/registry';
import { readExampleSource } from '../../_docs/source';
type Params = {
  params: Promise<{
    slug: string;
  }>;
};
export const dynamicParams = false;
export function generateStaticParams() {
  return COMPONENT_DOCS.map((doc) => ({ slug: doc.slug }));
}
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const doc = getComponentDoc((await params).slug);
  return doc ? { title: doc.name, description: doc.description } : {};
}
export default async function ComponentPage({ params }: Params) {
  const { slug } = await params;
  const doc = getComponentDoc(slug);
  if (!doc) notFound();
  const modules = await loadExamples(slug);
  const examples = await Promise.all(
    doc.examples.map(async (example) => ({
      ...example,
      code: await readExampleSource(slug, example.name),
      Component: modules[example.name] ?? null,
    })),
  );
  const Playground = doc.playground ? (modules[doc.playground] ?? null) : null;
  return <ComponentDocPage doc={doc} examples={examples} Playground={Playground} />;
}
