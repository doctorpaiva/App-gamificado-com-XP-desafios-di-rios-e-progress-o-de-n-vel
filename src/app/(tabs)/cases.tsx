import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { clinicalCases } from '../../cases/cases.data';
import AnimatedHeader from '../../components/AnimatedHeader';
import CaseCard from '../../components/cases/CaseCard';

export default function CasesScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <AnimatedHeader
        title="Casos Clínicos"
        subtitle="Aprendizado baseado em problemas"
        variant="cases"
      />

      {clinicalCases.map((item) => (
        <CaseCard
          key={item.id}
          data={item}
          onPress={() =>
            router.push(`/cases/${item.id}`)
          }
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
  },
});
