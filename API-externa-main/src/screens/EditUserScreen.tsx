import React, { useState, useEffect } from "react";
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
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";
import { loadUsers, saveUsers, User } from "../storage/storage";

// Tipagem para navigation e route
type EditUserNavigationProp = NativeStackNavigationProp<RootStackParamList, "EditUser">;
type EditUserRouteProp = RouteProp<RootStackParamList, "EditUser">;

interface Props {
  navigation: EditUserNavigationProp;
  route: EditUserRouteProp;
}

export default function EditUserScreen({ navigation, route }: Props) {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  // Carrega o usuário pelo ID da rota
  useEffect(() => {
    const loadUser = async () => {
      try {
        const stored = await loadUsers();
        const user = stored.find((u: User) => u.id === route.params.userId);
        if (user) {
          setName(user.name);
          setEmail(user.email);
        }
      } catch (error) {
        console.error("Erro ao carregar usuário:", error);
      }
    };
    loadUser();
  }, [route.params.userId]);

  // Salva alterações
  const handleSave = async () => {
    if (!name || !email) {
      Alert.alert("Erro", "Preencha todos os campos");
      return;
    }

    try {
      const stored = await loadUsers();
      const updated: User[] = stored.map((u: User) =>
        u.id === route.params.userId ? { ...u, name, email } : u
      );
      await saveUsers(updated);
      Alert.alert("Sucesso", "Usuário atualizado!");
      navigation.goBack();
    } catch (error) {
      console.error("Erro ao salvar usuário:", error);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View>
        <TextInput
          placeholder="Nome"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          keyboardType="email-address"
        />
        <Button title="Salvar Alterações" onPress={handleSave} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
});