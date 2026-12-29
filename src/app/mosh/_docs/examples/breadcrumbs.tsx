'use client';
import Link from 'next/link';
import { Download, Share2 } from '@/components/mosh/icons';
import {
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  Breadcrumbs,
  BreadcrumbSeparator,
} from '@/components/mosh/breadcrumbs';
import { Button } from '@/components/mosh/button';
import { IconButton } from '@/components/mosh/icon-button';
export function BreadcrumbsComposed() {
  return (
    <Breadcrumbs>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="#composed">Assets</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="#composed">Mia Rose</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Beach day carousel</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumbs>
  );
}
export function BreadcrumbsItems() {
  return (
    <Breadcrumbs
      items={[
        { label: 'Studio', href: '#from-items' },
        { label: 'Mia Rose', href: '#from-items' },
        { label: 'Photoshoots', href: '#from-items' },
        { label: 'Beach day carousel', href: '#from-items' },
        { label: 'Photo 4' },
      ]}
    />
  );
}
export function BreadcrumbsHeader() {
  return (
    <header className="flex w-full flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <Breadcrumbs
          items={[
            { label: 'Assets', href: '#in-a-page-header' },
            { label: 'Mia Rose', href: '#in-a-page-header' },
            { label: 'Beach day carousel' },
          ]}
        />
        <h2 className="mosh-display mt-3 text-[clamp(30px,6vw,44px)] text-mosh-fg">Beach day carousel</h2>
        <p className="mt-2 text-[14px] font-semibold text-mosh-muted">6 photos · made 2 hours ago</p>
      </div>
      <div className="flex items-center gap-2">
        <IconButton aria-label="Share carousel">
          <Share2 />
        </IconButton>
        <Button>
          <Download />
          Download all
        </Button>
      </div>
    </header>
  );
}
