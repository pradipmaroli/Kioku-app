import { useCallback, useEffect, useRef, useState } from 'react';

import { EMOJIS, FLIP_BACK_DELAY_MS, PAIR_COUNT } from '../constants/game';
import type { Card } from '../types/card';

function shuffle<T>(items: T[]): T[] {
  const next = [...items];

  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    const current = next[index];
    next[index] = next[swapIndex];
    next[swapIndex] = current;
  }

  return next;
}

function createDeck(): Card[] {
  const chosen = shuffle([...EMOJIS]).slice(0, PAIR_COUNT);
  const pairs = chosen.flatMap((emoji) => [emoji, emoji]);

  return shuffle(pairs).map((emoji, index) => ({
    id: index,
    emoji,
    isFaceUp: false,
    isMatched: false,
  }));
}

export function useMemoryGame() {
  const [cards, setCards] = useState<Card[]>(createDeck);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  // Refs stay in sync immediately, so a second tap cannot sneak in
  // before React re-renders with the first card face up.
  const cardsRef = useRef(cards);
  const isLockedRef = useRef(false);
  const flipTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const matchedPairs = cards.filter((card) => card.isMatched).length / 2;

  const clearFlipTimeout = useCallback(() => {
    if (flipTimeout.current) {
      clearTimeout(flipTimeout.current);
      flipTimeout.current = null;
    }
  }, []);

  useEffect(() => clearFlipTimeout, [clearFlipTimeout]);

  const restart = useCallback(() => {
    clearFlipTimeout();
    isLockedRef.current = false;
    setIsLocked(false);
    setMoves(0);
    const deck = createDeck();
    cardsRef.current = deck;
    setCards(deck);
  }, [clearFlipTimeout]);

  const flipCard = useCallback((id: number) => {
    if (isLockedRef.current) {
      return;
    }

    const current = cardsRef.current;
    const tapped = current.find((card) => card.id === id);
    if (!tapped || tapped.isFaceUp || tapped.isMatched) {
      return;
    }

    const openCards = current.filter((card) => card.isFaceUp && !card.isMatched);
    const revealed = current.map((card) =>
      card.id === id ? { ...card, isFaceUp: true } : card,
    );

    if (openCards.length === 0) {
      cardsRef.current = revealed;
      setCards(revealed);
      return;
    }

    const firstCard = openCards[0];
    setMoves((count) => count + 1);

    if (firstCard.emoji === tapped.emoji) {
      const matched = revealed.map((card) =>
        card.id === firstCard.id || card.id === id
          ? { ...card, isMatched: true }
          : card,
      );
      cardsRef.current = matched;
      setCards(matched);
      return;
    }

    cardsRef.current = revealed;
    setCards(revealed);
    isLockedRef.current = true;
    setIsLocked(true);

    flipTimeout.current = setTimeout(() => {
      const hidden = cardsRef.current.map((card) =>
        card.id === firstCard.id || card.id === id
          ? { ...card, isFaceUp: false }
          : card,
      );
      cardsRef.current = hidden;
      setCards(hidden);
      isLockedRef.current = false;
      setIsLocked(false);
      flipTimeout.current = null;
    }, FLIP_BACK_DELAY_MS);
  }, []);

  return { cards, moves, matchedPairs, isLocked, flipCard, restart };
}
