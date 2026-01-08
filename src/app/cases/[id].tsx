import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import AnimatedHeader from '../../components/AnimatedHeader';
import CaseOption from '../../components/cases/CaseOption';

import { clinicalCases } from '../../cases/cases.data';
import { useProgress } from '../../context/ProgressContext';

export default function CaseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addXP, completedCases } = useProgress();

  const clinicalCase = clinicalCases.find(
    (c) => c.id === id
  );

  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!clinicalCase) {
    return <Text>Caso não encontrado</Text>;
  }

  const alreadyCompleted = completedCases.includes(clinicalCase.id);

  const handleSelect = (optionId: string) => {
    if (selected || alreadyCompleted) return;

    const option = clinicalCase.options.find(
      (o) => o.id === optionId
    );

    if (!option) return;

    setSelected(optionId);
    setFeedback(option.feedback);

    if (option.isCorrect) {
      addXP(clinicalCase.xp, clinicalCase.id);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <AnimatedHeader
        title={clinicalCase.title}
        subtitle={clinicalCase.specialty}
        variant="cases"
      />

      <Text style={styles.description}>
        {clinicalCase.description}
      </Text>

      <View style={styles.options}>
        {clinicalCase.options.map((opt) => (
          <CaseOption
            key={opt.id}
            text={opt.text}
            disabled={!!selected || alreadyCompleted}
            onPress={() => handleSelect(opt.id)}
          />
        ))}
      </View>

      {feedback && (
        <View style={styles.feedbackBox}>
          <Text style={styles.feedbackText}>{feedback}</Text>
        </View>
      )}

      {alreadyCompleted && (
        <Text style={styles.done}>
          ✔ Caso já concluído
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
  },
  description: {
    color: '#E5E7EB',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
  },
  options: {
    marginBottom: 24,
  },
  feedbackBox: {
    backgroundColor: '#020617',
    padding: 16,
    borderRadius: 14,
  },
  feedbackText: {
    color: '#22D3EE',
    fontSize: 15,
    fontWeight: '600',
  },
  done: {
    marginTop: 16,
    color: '#22C55E',
    fontWeight: '700',
  },
});
