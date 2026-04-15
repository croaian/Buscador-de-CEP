import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, Button } from 'react-native';
import axios from 'axios';

export default function App() {
  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState('');
  const [error, setError] = useState('');

  // Função para buscar o endereço
  const buscarEndereco = async () => {
    if (!cep || !/^\d{5}-\d{3}$/.test(cep)) {
      setError('Por favor, insira um CEP válido (ex: 01001-000).');
      return;
    }

    try {
      const response = await axios.get(`https://viacep.com.br/ws/${cep.replace('-', '')}/json/`);
      const data = response.data;

      if (data.erro) {
        setEndereco('');
        setError('CEP não encontrado.');
      } else {
        setEndereco(`Endereço: ${data.logradouro}, ${data.bairro}, ${data.localidade}-${data.uf}`);
        setError('');
      }
    } catch (err) {
      setEndereco('');
      setError('Erro ao buscar o endereço. Tente novamente.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buscar Endereço por CEP</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o CEP (ex: 01001-000)"
        value={cep}
        onChangeText={setCep}
        keyboardType="numeric"
      />

      <Button title="Buscar Endereço" onPress={buscarEndereco} />

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {endereco ? <Text style={styles.result}>{endereco}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    height: 50,
    width: '100%',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 4,
    marginBottom: 16,
    paddingLeft: 10,
  },
  result: {
    fontSize: 18,
    color: 'green',
    marginTop: 16,
  },
  error: {
    fontSize: 18,
    color: 'red',
    marginTop: 16,
  },
});