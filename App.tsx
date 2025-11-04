import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';

export default function App() {
  const [input, setInput] = useState<string>('');

  return (
    <View style={styles.container}>
      <View style={styles.square}>
        <Text style={styles.title}>{input || 'Agrega algo'}</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Ingrese un texto"
        value={input}
        onChangeText={setInput}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
  },
  square: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 10,
    padding: 20,
    marginBottom: 30,
    minHeight: 120,
    justifyContent: 'center',
  },
  title: {
    fontWeight: '700',
    fontSize: 18,
    marginBottom: 12,
    color: '#007AFF',
    textAlign: 'center'
  },
  input: {
    height: 44,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    fontSize: 16,
  },
});
