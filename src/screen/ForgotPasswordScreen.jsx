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
import { LinearGradient } from "expo-linear-gradient";

export default function ChangePasswordScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const updatePassword = () => {
    if (!username || !newPassword) {
      return Alert.alert("Peringatan", "Masukkan username dan password baru");
    }

    Alert.alert(
      "Sukses",
      `Password untuk user "${username}" berhasil diubah`,
      [{ text: "OK", onPress: () => navigation.goBack() }]
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={["#f9f4f0", "#eedfd7", "#e2cfc3"]}
        style={StyleSheet.absoluteFillObject}
      />

      <View style={styles.glow1} />
      <View style={styles.glow2} />
      <View style={styles.glow3} />

      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Ganti Password</Text>
        <Text style={styles.subtitle}>
          Masukkan username dan password baru Anda.
        </Text>

        <View style={{ marginTop: 35 }}>
          <TextInput
            placeholder="Username"
            placeholderTextColor="#a69892"
            value={username}
            onChangeText={setUsername}
            style={styles.input}
          />

          <TextInput
            placeholder="Password Baru"
            placeholderTextColor="#a69892"
            value={newPassword}
            onChangeText={setNewPassword}
            style={styles.input}
            secureTextEntry
          />

          <TouchableOpacity style={styles.primaryBtn} onPress={updatePassword}>
            <LinearGradient
              colors={["#8b6a52", "#6b4638"]}
              style={styles.primaryBtnGradient}
            >
              <Text style={styles.primaryBtnText}>UBAH PASSWORD</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={{ marginTop: 22 }}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>← Kembali ke Login</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 28, justifyContent: "center" },
  title: {
    fontSize: 30,
    fontWeight: "900",
    color: "#4f3d30",
    textAlign: "center",
    letterSpacing: 1.2,
  },
  subtitle: {
    textAlign: "center",
    color: "#7a665c",
    marginTop: 10,
    fontSize: 15,
    lineHeight: 22,
  },
  input: {
    padding: 15,
    borderRadius: 14,
    fontSize: 16,
    backgroundColor: "rgba(255,255,255,0.50)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { height: 3 },
    marginTop: 15,
  },
  primaryBtn: {
  borderRadius: 16,
  overflow: "hidden",
  marginTop: 20,
  elevation: 5,
  height: 65, 
},

primaryBtnGradient: {
  flex: 1,
  justifyContent: "center", 
  alignItems: "center",
  borderRadius: 16,
  paddingHorizontal: 20,
},

primaryBtnText: {
  color: "#fff",
  fontWeight: "900",
  fontSize: 16,
  letterSpacing: 1,
  textAlign: "center",
},

  backText: {
    textAlign: "center",
    color: "#7b5642",
    fontWeight: "700",
    fontSize: 15,
  },
  glow1: {
    position: "absolute",
    top: -120,
    left: -90,
    width: 350,
    height: 350,
    backgroundColor: "#ffe6d5",
    borderRadius: 300,
    opacity: 0.55,
  },
  glow2: {
    position: "absolute",
    bottom: -120,
    right: -70,
    width: 320,
    height: 320,
    backgroundColor: "#f5d3c8",
    borderRadius: 300,
    opacity: 0.50,
  },
  glow3: {
    position: "absolute",
    top: 280,
    right: -50,
    width: 200,
    height: 200,
    backgroundColor: "#ffffff",
    borderRadius: 200,
    opacity: 0.25,
  },
});
