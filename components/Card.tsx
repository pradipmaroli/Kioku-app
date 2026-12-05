import { StyleSheet, Text, TouchableOpacity } from 'react-native';

import { FACE_DOWN_SYMBOL } from '../constants/game';
import { colors } from '../constants/theme';
import type { Card as CardType } from '../types/card';

type CardProps = {
  card: CardType;
  disabled: boolean;
  onPress: (id: number) => void;
};

export function Card({ card, disabled, onPress }: CardProps) {
  const isRevealed = card.isFaceUp || card.isMatched;

  return (
    <TouchableOpacity
      style={[styles.card, card.isMatched && styles.matched]}
      activeOpacity={0.8}
      disabled={disabled || card.isFaceUp || card.isMatched}
      accessibilityRole="button"
      accessibilityLabel={isRevealed ? `Card showing ${card.emoji}` : 'Hidden card'}
      onPress={() => onPress(card.id)}
    >
      <Text style={styles.cardEmoji}>{isRevealed ? card.emoji : FACE_DOWN_SYMBOL}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '22%',
    aspectRatio: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  matched: {
    backgroundColor: colors.cardMatched,
  },
  cardEmoji: {
    fontSize: 30,
  },
});
