import React, { useState } from 'react';

import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Image,
  TouchableOpacity,
  Text
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';

import {
  insertProblema,
  updateProblema
} from '../database/Database';

export default function CadastroScreen({ route, navigation }) {

  const problema = route.params?.problema;

  const [tipo, setTipo] = useState(problema?.tipo || '');
  const [local, setLocal] = useState(problema?.local || '');
  const [descricao, setDescricao] = useState(problema?.descricao || '');
  const [imagem, setImagem] = useState(null);

  const tirarFoto = async () => {

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.5,
    });

    if (!result.canceled) {
      setImagem(result.assets[0].uri);
    }
  };

  const pegarLocalizacao = async () => {

    let { status } =
      await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted') {
      alert('Permissão negada');
      return;
    }

    let location =
      await Location.getCurrentPositionAsync({});

    setLocal(
      `Lat: ${location.coords.latitude},
       Lng: ${location.coords.longitude}`
    );
  };

  const salvar = () => {

    if (problema) {

      updateProblema(
        problema.id,
        tipo,
        local,
        descricao
      );

    } else {

      insertProblema(
        tipo,
        local,
        descricao
      );
    }

    navigation.goBack();
  };

  return (

    <View style={styles.container}>

      <TextInput
        placeholder="Tipo do problema"
        style={styles.input}
        value={tipo}
        onChangeText={setTipo}
      />

      <TextInput
        placeholder="Local"
        style={styles.input}
        value={local}
        onChangeText={setLocal}
      />

      <TextInput
        placeholder="Descrição"
        style={styles.input}
        value={descricao}
        onChangeText={setDescricao}
      />

      {/* FOTO */}
      <TouchableOpacity onPress={tirarFoto}>
        <Text style={{ color: 'blue', marginBottom: 10 }}>
          📸 Tirar Foto
        </Text>
      </TouchableOpacity>

      {imagem && (
        <Image
          source={{ uri: imagem }}
          style={{
            width: 100,
            height: 100,
            marginBottom: 10
          }}
        />
      )}

      {/* GPS */}
      <Button
        title="📍 Usar GPS"
        onPress={pegarLocalizacao}
      />

      {/* SALVAR */}
      <Button
        title="Salvar"
        onPress={salvar}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20
  },

  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
    borderRadius: 8
  }

});
