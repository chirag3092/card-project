'use client';

import { initialCards } from '@/lib/data';
import { createCard } from '@/lib/utils';
import { Card } from '@/types';
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';

type CardContextValue = {
  cards: Card[];
  selectedCardId: string;
  selectedCard?: Card;
  showNumber: boolean;
  selectCard: (id: string) => void;
  toggleFreeze: (id: string) => void;
  addCard: (holderName: string) => void;
  setShowNumber: (value: boolean) => void;
};

const CardContext = createContext<CardContextValue | undefined>(undefined);

export const CardProvider = ({ children }: { children: React.ReactNode }) => {
  const [cards, setCards] = useState<Card[]>(initialCards);
  const [selectedCardId, setSelectedCardId] = useState<string>(
    initialCards[0]?.id ?? ''
  );
  const [showNumber, setShowNumber] = useState(false);

  useEffect(() => {
    const storedCards = localStorage.getItem('cards');
    const storedSelected = localStorage.getItem('selectedCardId');

    if (storedCards) {
      try {
        const parsed: Card[] = JSON.parse(storedCards);
        setCards(parsed);
        if (storedSelected) {
          setSelectedCardId(storedSelected);
        } else if (parsed.length) {
          setSelectedCardId(parsed[0].id);
        }
      } catch (error) {
        console.error('Failed to parse saved cards', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cards', JSON.stringify(cards));
  }, [cards]);

  useEffect(() => {
    if (selectedCardId) {
      localStorage.setItem('selectedCardId', selectedCardId);
    }
  }, [selectedCardId]);

  const selectCard = (id: string) => {
    setSelectedCardId(id);
    setShowNumber(false);
  };

  const toggleFreeze = (id: string) => {
    setCards(prev =>
      prev.map(card =>
        card.id === id
          ? { ...card, status: card.status === 'frozen' ? 'active' : 'frozen' }
          : card
      )
    );
  };

  const addCard = (holderName: string) => {
    const newCard = createCard(holderName);
    setCards(prev => [...prev, newCard]);
    setSelectedCardId(newCard.id);
    setShowNumber(true);
  };

  const value = useMemo<CardContextValue>(
    () => ({
      cards,
      selectedCardId,
      selectedCard: cards.find(card => card.id === selectedCardId),
      showNumber,
      selectCard,
      toggleFreeze,
      addCard,
      setShowNumber
    }),
    [cards, selectedCardId, showNumber]
  );

  return <CardContext.Provider value={value}>{children}</CardContext.Provider>;
};

export const useCardContext = () => {
  const context = useContext(CardContext);
  if (!context) {
    throw new Error('useCardContext must be used within CardProvider');
  }
  return context;
};
