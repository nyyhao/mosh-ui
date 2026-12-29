'use client';
import { useState } from 'react';
import { Pagination } from '@/components/mosh/pagination';
export function PaginationControlled() {
  const [page, setPage] = useState(3);
  const perPage = 12;
  const total = 140;
  const first = (page - 1) * perPage + 1;
  const last = Math.min(page * perPage, total);
  return (
    <div className="mx-auto flex w-full max-w-[520px] flex-col items-center gap-4">
      <p className="text-[14px] font-semibold text-mosh-muted">
        Photos{' '}
        <span className="tabular-nums text-mosh-fg">
          {first}–{last}
        </span>{' '}
        of {total}
      </p>
      <Pagination page={page} pageCount={Math.ceil(total / perPage)} onPageChange={setPage} />
    </div>
  );
}
export function PaginationLong() {
  const [page, setPage] = useState(24);
  return <Pagination page={page} pageCount={48} siblings={2} onPageChange={setPage} />;
}
export function PaginationLinks() {
  return <Pagination page={2} pageCount={9} getHref={(page) => `#links-page-${page}`} />;
}
