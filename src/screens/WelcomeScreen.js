import { StyleSheet, Text, View } from 'react-native';

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao Meduca</Text>

      <Text style={styles.step}>1️⃣ Aprenda com curiosidades médicas</Text>
      <Text style={styles.step}>2️⃣ Explore temas de saúde e ciência</Text>
      <Text style={styles.step}>3️⃣ Evolua seu conhecimento diariamente</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F4F6FA'
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30
  },
  step: {
    fontSize: 18,
    marginVertical: 8
  }
});
