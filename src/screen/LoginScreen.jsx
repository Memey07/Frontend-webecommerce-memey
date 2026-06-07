import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  StatusBar,
  Dimensions,
  Modal,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { FontAwesome, Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function LoginScreen({ navigation }) {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");

  const [socialModal, setSocialModal] = useState(false);
  const [socialProvider, setSocialProvider] = useState(""); 
  const [socialName, setSocialName] = useState("");
  const [socialPassword, setSocialPassword] = useState("");

  const login = async () => {
    if (!id || !password)
      return Alert.alert("Error", "Isi username/email dan password");

    try {
      const storedUser = await AsyncStorage.getItem("loggedUser");
      if (!storedUser)
        return Alert.alert("Error","User tidak ditemukan, silahkan daftar dulu!");

      const user = JSON.parse(storedUser);

      if ((id === user.username || id === user.email) && password === user.password) {
        await AsyncStorage.setItem("loggedUser", JSON.stringify(user));
        Alert.alert("Berhasil", `Login berhasil! Selamat datang, ${user.username} ✨`);
        navigation.replace("Home");
      } else {
        Alert.alert("Error", "Username/email atau password salah!");
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Terjadi kesalahan saat login!");
    }
  };

  const handleSocialPress = (provider) => {
    setSocialProvider(provider);
    setSocialName("");
    setSocialPassword("");
    setSocialModal(true);
  };

  const confirmSocialLogin = async () => {
    if (!socialName || !socialPassword)
      return Alert.alert("Error", "Isi nama dan password!");

    try {
      const userData = {
        username: socialName,
        email: `${socialName}@${socialProvider.toLowerCase()}.com`,
        password: socialPassword,
        provider: socialProvider,
        photo: null,
      };

      await AsyncStorage.setItem("loggedUser", JSON.stringify(userData));

      Alert.alert("Berhasil", `Login ${socialProvider} berhasil!`, [
        { text: "OK", onPress: () => {
            setSocialModal(false);
            navigation.replace("Home");
        }},
      ]);
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Gagal login!");
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar 
        barStyle="dark-content" 
        translucent 
        backgroundColor="transparent" 
      />

      <LinearGradient
        colors={["#FAF3E8", "#E9D8C3", "#D7BFA4"]}
        style={styles.background}
      />

      <View style={[styles.circle, styles.circle1]} />
      <View style={[styles.circle, styles.circle2]} />
      <View style={[styles.circle, styles.circle3]} />

      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <Ionicons name="heart" size={28} color="#8D6243" style={styles.loveIcon} />
            <Image source={require("../../assets/Logo.png")} style={styles.logo} />
            <Ionicons name="heart" size={28} color="#8D6243" style={styles.loveIcon} />
          </View>
          <Text style={styles.brand}>BEAUTY SKINCARE</Text>
          <Text style={styles.tagline}>Glow With Confidence</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Selamat Datang</Text>
          <Text style={styles.subtitle}>Masuk dan mulai merawat kulitmu ✨</Text>

          <TextInput
            placeholder="Email atau Username"
            placeholderTextColor="#9C836E"
            style={styles.input}
            value={id}
            onChangeText={setId}
          />

          <TextInput
            placeholder="Password"
            secureTextEntry
            placeholderTextColor="#9C836E"
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
            <Text style={styles.linkCenter}>Lupa Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={login}>
            <LinearGradient colors={["#A77B5A", "#8D6243"]} style={styles.primaryBtn}>
              <View style={styles.btnContent}>
                <FontAwesome name="sign-in" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
                <Text style={styles.primaryBtnText}>MASUK</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.socialRow}>
            <TouchableOpacity 
              style={styles.iconCircle} 
              onPress={() => handleSocialPress("Google")}
            >
              <FontAwesome name="google" size={24} color="#8D6243" />
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.iconCircle} 
              onPress={() => handleSocialPress("Facebook")}
            >
              <FontAwesome name="facebook-f" size={24} color="#8D6243" />
            </TouchableOpacity>
          </View>

          <View style={styles.footerRow}>
            <Text style={{ color: "#4C2E1E" }}>Belum punya akun?</Text>
            <TouchableOpacity onPress={() => navigation.navigate("Register")}>
              <Text style={styles.register}> Daftar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>

      <Modal visible={socialModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.socialModalCard}>
            <Text style={styles.modalTitle}>Login {socialProvider}</Text>
            <TextInput
              placeholder={`Nama ${socialProvider}`}
              placeholderTextColor="#9C836E"
              value={socialName}
              onChangeText={setSocialName}
              style={styles.input}
            />
            <TextInput
              placeholder="Password"
              placeholderTextColor="#9C836E"
              secureTextEntry
              value={socialPassword}
              onChangeText={setSocialPassword}
              style={styles.input}
            />
            <TouchableOpacity onPress={confirmSocialLogin}>
              <LinearGradient colors={["#A77B5A", "#8D6243"]} style={styles.primaryBtn}>
                <Text style={styles.primaryBtnText}>LANJUTKAN</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setSocialModal(false)}>
              <Text style={styles.cancelText}>Batal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  circle: {
    position: "absolute",
    borderRadius: 999,
  },
  circle1: {
    top: -40,
    right: -40,
    width: 220,
    height: 220,
    backgroundColor: "#D9BC9F",
  },
  circle2: {
    top: 30,
    right: -60,
    width: 180,
    height: 180,
    backgroundColor: "#C9A98B",
    opacity: 0.5,
  },
  circle3: {
    top: -70,
    right: 90,
    width: 160,
    height: 160,
    backgroundColor: "#E3CCB3",
    opacity: 0.7,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 5,
  },
  logo: {
    width: 110,
    height: 110,
    resizeMode: "contain",
    backgroundColor: "transparent",
  },
  loveIcon: {
    marginHorizontal: 12,
  },
  brand: {
    fontSize: 24,
    fontWeight: "800",
    color: "#4C2E1E",
    letterSpacing: 1,
  },
  tagline: {
    color: "#826C58",
    fontSize: 13,
    marginTop: 2,
    fontWeight: "500",
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    padding: 20,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#D7BFA4",
  },
  title: {
    fontSize: 22,
    fontWeight: "900",
    textAlign: "center",
    color: "#4C2E1E",
  },
  subtitle: {
    textAlign: "center",
    color: "#826C58",
    marginBottom: 15,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D7BFA4",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    color: "#4C2E1E",
  },
  linkCenter: {
    color: "#8D6243",
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 15,
    textDecorationLine: "underline",
  },
  primaryBtn: {
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: "center",
    marginBottom: 12,
  },
  btnContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 16,
    letterSpacing: 1,
  },
 
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D7BFA4",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 15, 
    elevation: 2, 
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 15,
  },
  register: {
    color: "#8D6243",
    fontWeight: "900",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  socialModalCard: {
    backgroundColor: "#FFFFFF",
    width: "85%",
    padding: 25,
    borderRadius: 30,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#4C2E1E",
  },
  cancelText: {
    color: "#8D6243",
    textAlign: "center",
    fontWeight: "bold",
    marginTop: 5,
  },
});