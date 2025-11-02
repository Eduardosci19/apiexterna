import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { loadUsers, saveUsers, User } from "../storage/storage";

type AddUserNavigationProp = NativeStackNavigationProp<RootStackParamList, "AddUser">;

export default function AddUserScreen({ navigation }: { navigation: AddUserNavigationProp }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleAdd = async () => {
    if (!name || !email) {
      Alert.alert("Erro", "Preencha todos os campos");
      return;
    }

    const stored = await loadUsers();
    const newUser: User = { id: Date.now(), name, email };
    await saveUsers([...stored, newUser]);

    Alert.alert("Sucesso", "Usuário adicionado!");
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View>
        <TextInput placeholder="Nome" value={name} onChangeText={setName} style={styles.input} />
        <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" />
        <Button title="Salvar Usuário" onPress={handleAdd} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 16 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 8, marginBottom: 12 },
});