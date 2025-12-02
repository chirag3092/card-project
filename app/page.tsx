'use client';

import AddCardModal from '@/components/cards/AddCardModal';
import CardCarousel from '@/components/cards/CardCarousel';
import CardDetails from '@/components/cards/CardDetails';
import CommentPanel from '@/components/comments/CommentPanel';
import Sidebar from '@/components/layout/Sidebar';
import RecentTransactions from '@/components/transactions/RecentTransactions';
import { PlusIcon } from '@/components/icons';
import Button from '@/components/ui/Button';
import { useCardContext } from '@/context/CardContext';
import { useState } from 'react';

export default function Page() {
  const { selectedCard } = useCardContext();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="flex min-h-screen bg-frost">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border bg-white px-6 py-4">
          <div>
            <div className="text-sm font-semibold text-muted">Available balance</div>
            <div className="flex items-center gap-2 text-3xl font-bold text-navy">
              <span className="rounded-lg bg-primary px-2 py-1 text-sm text-white">S$</span>
              {selectedCard?.availableBalance.toLocaleString('en-SG') ?? '0'}
            </div>
          </div>
          <Button
            variant="navy"
            onClick={() => setShowModal(true)}
            className="rounded-xl px-5 py-2.5"
          >
            <PlusIcon className="h-5 w-5" /> New card
          </Button>
        </header>

        <main className="flex flex-1 flex-col lg:flex-row">
          <section className="flex-1 space-y-6 px-6 py-6">
            <CardCarousel />

            <div className="grid gap-6 lg:grid-cols-2">
              <CardDetails card={selectedCard} />
              <RecentTransactions card={selectedCard} />
            </div>
          </section>

          <CommentPanel />
        </main>
      </div>

      <AddCardModal open={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}
