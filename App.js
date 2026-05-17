import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet
} from "react-native";

// importar sqlite

// criar o banco

export default function App() {
//fazer os estados

  useEffect(() => {
//iniciar a tabela e os dados
  }, []);

  function criarTabela() {
  //criar
  }

  function listarNotas() {
   //criar
  }

  function salvarNota() {
   //criar
  }

  function inserirNota() {
   //criar
  }

  function atualizarNota() {
   //criar
  }

  function editarNota(item) {
    //criar
  }

  function excluirNota(id) {
   //criar
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        App de Notas SQLite
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Digite uma nota"
        value={nota}
        onChangeText={setNota}
      />

      <Button
        title={editandoId ? "Atualizar" : "Salvar"}
        onPress={salvarNota}
      />

      <FlatList
        data={notas}
        keyExtractor={(item) =>
          item.id.toString()
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.texto}</Text>

            <View style={styles.botoes}>
              <TouchableOpacity
                onPress={() => editarNota(item)}
              >
                <Text>✏️</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => excluirNota(item.id)}
              >
                <Text>🗑</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20
  },

  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10
  },

  item: {
    borderWidth: 1,
    padding: 15,
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between"
  },

  botoes: {
    flexDirection: "row",
    gap: 20
  }
});