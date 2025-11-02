import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface Props {
  name: string;
  email: string;
}

export default function UserCard({ name, email }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.email}>{email}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#f5f5f5", padding: 15, marginVertical: 8, borderRadius: 8 },
  name: { fontSize: 18, fontWeight: "bold" },
  email: { fontSize: 14, color: "#555" },
});
