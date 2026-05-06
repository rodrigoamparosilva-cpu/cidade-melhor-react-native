import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';

import { getProblemas, deleteProblema } from '../database/Database';

export default function ListaScreen({ navigation }) {
  const [dados, setDados] = useState([]);

  const carregar = () => {
    getProblemas(setDados);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', carregar);
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <FlatList
        data={dados}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.tipo}</Text>
            <Text>{item.local}</Text>
            <Text>{item.descricao}</Text>

            <View style={styles.actions}>
              <Button
                title="Editar"
                onPress={() => navigation.navigate('Cadastro', { problema: item })}
              />
              <Button
                title="Excluir"
                onPress={() => {
                  deleteProblema(item.id);
                  carregar();
                }}
              />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 10
  },
  title: {
    fontWeight: 'bold'
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  }
});
