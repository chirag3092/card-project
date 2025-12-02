'use client';

import { ChevronLeft, ChevronRight, EyeIcon } from '@/components/icons';
import Button from '@/components/ui/Button';
import Tabs from '@/components/ui/Tabs';
import { useCardContext } from '@/context/CardContext';
import CardFace from './CardFace';
import CardActions from './CardActions';

export default function CardCarousel() {
  const {
    cards,
    selectedCardId,
    selectedCard,
    selectCard,
    showNumber,
    setShowNumber
  } = useCardContext();

  const currentIndex = cards.findIndex(card => card.id === selectedCardId);

  const goTo = (index: number) => {
    if (!cards.length) return;
    const nextIndex = (index + cards.length) % cards.length;
    selectCard(cards[nextIndex].id);
  };

  const next = () => goTo(currentIndex + 1);
  const prev = () => goTo(currentIndex - 1);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <Tabs
          tabs={[
            { key: 'debit', label: 'My debit cards' },
            { key: 'company', label: 'All company cards' }
          ]}
          active="debit"
          onChange={() => undefined}
        />
        <button
          className="flex items-center gap-2 text-sm font-semibold text-azure hover:text-azure/80"
          onClick={() => setShowNumber(!showNumber)}
        >
          <EyeIcon className="h-4 w-4" />
          {showNumber ? 'Hide card number' : 'Show card number'}
        </button>
      </div>

      <div className="relative flex items-center gap-4">
        <button
          aria-label="Previous card"
          onClick={prev}
          className="hidden rounded-full bg-white p-3 shadow-card ring-1 ring-border transition hover:scale-105 hover:text-azure sm:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex-1 space-y-4">
          {selectedCard && <CardFace card={selectedCard} showNumber={showNumber} />}
          <div className="flex justify-center gap-2">
            {cards.map((card, index) => (
              <button
                key={card.id}
                aria-label={`Go to card ${card.holderName}`}
                onClick={() => selectCard(card.id)}
                className={`h-2 w-6 rounded-full transition ${
                  index === currentIndex ? 'bg-azure' : 'bg-border'
                }`}
              />
            ))}
          </div>
          <CardActions card={selectedCard} />
        </div>

        <button
          aria-label="Next card"
          onClick={next}
          className="hidden rounded-full bg-white p-3 shadow-card ring-1 ring-border transition hover:scale-105 hover:text-azure sm:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
