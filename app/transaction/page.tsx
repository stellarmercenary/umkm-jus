import React from 'react'
import TransactionTable from '@/components/transaction-table'
import Search from '@/components/search'
import { CreateButton } from '@/components/button'

export default async function Transaction({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; page?: string }>;
}) {
  const params = await searchParams;

  const query = params.query || "";
  const currentPage = Number(params.page) || 1;

  return (
    <div className="max-w-3xl mx-auto mt-5">
      <div className="flex items-center justify-between gap-1 mb-5">
        <Search />
        <CreateButton />
      </div>

      <TransactionTable query={query} currentPage={currentPage} />
    </div>
  );
}
