import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    if (!username || !email || !password) {
      return Alert.alert("Error", "Lengkapi semua data!");
    }

    try {
      const userData = {
        username,
        email,
        password,
        phone: "", 
        photo: null, 
      };

      await AsyncStorage.setItem("loggedUser", JSON.stringify(userData));

      Alert.alert("Berhasil", "Pendaftaran berhasil!", [
        { text: "OK", onPress: () => navigation.replace("Login") },
      ]);
    } catch (error) {
      Alert.alert("Error", "Gagal menyimpan data!");
      console.log(error);
    }
  };

  return (
    <LinearGradient colors={["#FFF6F2", "#F3E9E4"]} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Daftar Akun</Text>

        <View style={styles.card}>
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#BFA69B"
            value={username}
            onChangeText={setUsername}
          />

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#BFA69B"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#BFA69B"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.primaryBtn} onPress={register}>
            <Text style={styles.primaryBtnText}>DAFTAR</Text>
          </TouchableOpacity>

          <View style={styles.bottomLink}>
            <Text style={{ color: "#7D5A4F" }}>Sudah punya akun?</Text>
            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <Text style={styles.linkText}> Masuk</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: "center" },

  title: {
    fontSize: 28,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 24,
    color: "#3B2B22",
  },

  card: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 20,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
  },

  input: {
    borderWidth: 1,
    borderColor: "#E8D8CF",
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
    fontSize: 16,
    color: "#3B2B22",
    fontWeight: "500",
  },

  primaryBtn: {
    backgroundColor: "#6B4638",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 8,
  },
  primaryBtnText: { color: "#fff", fontWeight: "900", fontSize: 16 },

  bottomLink: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 16,
  },

  linkText: { color: "#8B5A47", fontWeight: "800" },
});
