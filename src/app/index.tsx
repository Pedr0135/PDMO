import { useState } from 'react';
import { Alert, Pressable, StyleSheet, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export default function HomeScreen() {
  const [nome, setNome] = useState('');
  const [timeVencedor, setTimeVencedor] = useState('');

  function enviarPalpite() {
    Alert.alert('Palpite enviado', `Nome: ${nome}\nTime vencedor: ${timeVencedor}`);
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView type="backgroundElement" style={styles.formBox}>
          <ThemedText type="subtitle" style={styles.title}>
            Palpite da Copa
          </ThemedText>

          <ThemedView style={styles.fieldGroup}>
            <ThemedText type="smallBold">Nome</ThemedText>
            <TextInput
              value={nome}
              onChangeText={setNome}
              placeholder="Digite seu nome"
              placeholderTextColor="#7a7f87"
              style={styles.input}
            />
          </ThemedView>

          <ThemedView style={styles.fieldGroup}>
            <ThemedText type="smallBold">Quem você acha que vai ganhar a Copa</ThemedText>
            <TextInput
              value={timeVencedor}
              onChangeText={setTimeVencedor}
              placeholder="Digite o time vencedor"
              placeholderTextColor="#7a7f87"
              style={styles.input}
            />
          </ThemedView>

          <Pressable style={styles.button} onPress={enviarPalpite}>
            <ThemedText type="smallBold" style={styles.buttonText}>
              Enviar
            </ThemedText>
          </Pressable>
        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  safeArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.three,
  },
  formBox: {
    width: '100%',
    maxWidth: 420,
    minHeight: 420,
    justifyContent: 'center',
    gap: Spacing.four,
    borderRadius: Spacing.two,
    padding: Spacing.five,
  },
  title: {
    textAlign: 'center',
  },
  fieldGroup: {
    gap: Spacing.two,
    backgroundColor: 'transparent',
  },
  input: {
    minHeight: 48,
    borderRadius: Spacing.two,
    borderWidth: 1,
    borderColor: '#c8ccd2',
    backgroundColor: '#ffffff',
    color: '#111827',
    paddingHorizontal: Spacing.three,
    fontSize: 16,
  },
  button: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Spacing.two,
    backgroundColor: '#1f6feb',
    paddingHorizontal: Spacing.three,
  },
  buttonText: {
    color: '#ffffff',
  },
});
