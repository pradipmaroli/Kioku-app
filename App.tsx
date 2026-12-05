import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { Card } from './components/Card';
import { ScoreBoard } from './components/ScoreBoard';
import { WinOverlay } from './components/WinOverlay';
import { PAIR_COUNT } from './constants/game';
import { colors } from './constants/theme';
import { useMemoryGame } from './hooks/useMemoryGame';

export default function App() {
  const { cards, moves, matchedPairs, isLocked, flipCard, restart } = useMemoryGame();
  const hasWon = matchedPairs === PAIR_COUNT;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />

        <View style={styles.header}>
          <Text style={styles.title}>Kioku</Text>
          <Text style={styles.subtitle}>Find all matching pairs!</Text>
        </View>

        <ScoreBoard moves={moves} matchedPairs={matchedPairs} />

        <View style={styles.gridWrap}>
          <View style={styles.grid}>
            {cards.map((card) => (
              <Card key={card.id} card={card} disabled={isLocked} onPress={flipCard} />
            ))}
          </View>
          {hasWon ? <WinOverlay moves={moves} onRestart={restart} /> : null}
        </View>

        <TouchableOpacity style={styles.restartButton} onPress={restart}>
          <Text style={styles.restartText}>Restart Game</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>Match all {PAIR_COUNT} pairs to win!</Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    marginBottom: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.muted,
    marginTop: 5,
  },
  gridWrap: {
    position: 'relative',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'center',
  },
  restartButton: {
    backgroundColor: colors.accent,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },
  restartText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: 20,
    fontSize: 13,
  },
});
