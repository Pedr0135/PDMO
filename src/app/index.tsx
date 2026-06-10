import React, { useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const TIMES: string[] = [
  'Brasil', 'Argentina', 'França', 'Alemanha', 'Espanha',
  'Portugal', 'Inglaterra', 'Itália', 'Holanda', 'Uruguai',
  'Croácia', 'Marrocos', 'Japão', 'Estados Unidos', 'México',
];

export default function HomeScreen() {
  const theme = useTheme();
  const safeAreaInsets = useSafeAreaInsets();
  const [nome, setNome] = useState('');
  const [time, setTime] = useState('');
  const [nomeError, setNomeError] = useState('');
  const [timeFiltrado, setTimeFiltrado] = useState<string[]>([]);
  const [mostrarLista, setMostrarLista] = useState(false);

  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: { paddingTop: Spacing.six, paddingBottom: Spacing.four },
  });

  function validarNome(valor: string) {
    setNome(valor);
    if (!valor.trim()) {
      setNomeError('Nome é obrigatório.');
    } else if (valor.trim().length < 2) {
      setNomeError('Nome deve ter pelo menos 2 caracteres.');
    } else if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(valor.trim())) {
      setNomeError('Nome deve conter apenas letras.');
    } else {
      setNomeError('');
    }
  }

  function filtrarTimes(valor: string) {
    setTime(valor);
    if (!valor.trim()) {
      setTimeFiltrado([]);
      setMostrarLista(false);
      return;
    }
    const filtrados = TIMES.filter(t =>
      t.toLowerCase().includes(valor.toLowerCase())
    );
    setTimeFiltrado(filtrados);
    setMostrarLista(filtrados.length > 0);
  }

  function selecionarTime(t: string) {
    setTime(t);
    setMostrarLista(false);
  }

  function enviar() {
    validarNome(nome);
    if (!nome.trim() || nomeError || !time.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos corretamente!');
      return;
    }
    Alert.alert('Enviado!', `Nome: ${nome}\nTime: ${time}`);
    setNome('');
    setTime('');
    setNomeError('');
  }

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}
      keyboardShouldPersistTaps="handled">
      <ThemedView style={styles.container}>
        <ThemedText type="subtitle" style={styles.title}>
          Copa do Mundo 2026
        </ThemedText>

        {/* Campo: Seu nome */}
        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText type="smallBold" style={styles.label}>
            Seu nome
          </ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                borderColor: nomeError ? '#e53e3e' : theme.backgroundSelected,
                color: theme.text,
                backgroundColor: theme.background,
              },
            ]}
            placeholder="Digite seu nome"
            placeholderTextColor={theme.textSecondary}
            value={nome}
            onChangeText={validarNome}
            autoCapitalize="words"
          />
          {!!nomeError && (
            <ThemedText style={styles.errorText}>{nomeError}</ThemedText>
          )}
        </ThemedView>

        {/* Campo: Qual time vai ganhar */}
        <ThemedView type="backgroundElement" style={[styles.card, { zIndex: 10 }]}>
          <ThemedText type="smallBold" style={styles.label}>
            Qual time vai ganhar
          </ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                borderColor: theme.backgroundSelected,
                color: theme.text,
                backgroundColor: theme.background,
              },
            ]}
            placeholder="Digite o time"
            placeholderTextColor={theme.textSecondary}
            value={time}
            onChangeText={filtrarTimes}
            onBlur={() => setTimeout(() => setMostrarLista(false), 150)}
            autoCapitalize="words"
          />
          {mostrarLista && (
            <ThemedView type="backgroundElement" style={styles.autocompleteList}>
              {timeFiltrado.map(t => (
                <Pressable key={t} onPress={() => selecionarTime(t)}>
                  <ThemedText style={styles.autocompleteItem}>{t}</ThemedText>
                </Pressable>
              ))}
            </ThemedView>
          )}
        </ThemedView>

        <ThemedView style={styles.buttonRow}>
          <Pressable
            style={({ pressed }) => [styles.button, pressed && { opacity: 0.8 }]}
            onPress={enviar}>
            <ThemedText style={styles.buttonText}>Enviar</ThemedText>
          </Pressable>
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: { flex: 1 },
  contentContainer: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.six,
    paddingBottom: Spacing.four,
  },
  container: {
    width: '100%',
    maxWidth: 420,
    gap: Spacing.three,
  },
  title: {
    textAlign: 'center',
    marginBottom: Spacing.two,
  },
  card: {
    borderRadius: 12,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  label: {
    marginBottom: Spacing.one,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  errorText: {
    color: '#e53e3e',
    fontSize: 12,
    marginTop: 2,
  },
  autocompleteList: {
    borderRadius: 8,
    marginTop: Spacing.one,
    overflow: 'hidden',
  },
  autocompleteItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 15,
  },
  buttonRow: {
    alignItems: 'flex-end',
    marginTop: Spacing.one,
  },
  button: {
    backgroundColor: '#1f6feb',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
});
