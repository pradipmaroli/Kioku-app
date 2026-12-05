import { StyleSheet, Text, View } from 'react-native';

import { PAIR_COUNT } from '../constants/game';
import { colors } from '../constants/theme';

type ScoreBoardProps = {
  moves: number;
  matchedPairs: number;
};

export function ScoreBoard({ moves, matchedPairs }: ScoreBoardProps) {
  return (
    <View style={styles.scoreContainer}>
      <View style={styles.scoreBox}>
        <Text style={styles.scoreLabel}>MOVES</Text>
        <Text style={styles.scoreValue}>{moves}</Text>
      </View>

      <View style={styles.scoreBox}>
        <Text style={styles.scoreLabel}>MATCHED</Text>
        <Text style={styles.scoreValue}>
          {matchedPairs} / {PAIR_COUNT}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scoreContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 25,
  },
  scoreBox: {
    flex: 1,
    backgroundColor: colors.scoreBox,
    padding: 18,
    borderRadius: 14,
  },
  scoreLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
  },
  scoreValue: {
    color: colors.text,
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 8,
  },
});
