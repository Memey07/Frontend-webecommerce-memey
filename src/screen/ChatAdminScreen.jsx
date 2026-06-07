import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { Ionicons, FontAwesome } from "@expo/vector-icons"; 

export default function ChatAdmin({ route, navigation }) { 
  const initialMessage = route?.params?.initialMessage || "";

  const [messages, setMessages] = useState([
    {
      from: "admin",
      text: "Halo kak! 👋 Selamat datang di layanan Admin. Ada yang ingin kakak tanyakan seputar produk atau pemesanan?",
    },
  ]);

  const [input, setInput] = useState("");
  const flatListRef = useRef(null);

  const getSmartReply = (text) => {
    const lower = text.toLowerCase();

    if (lower.includes("harga") || lower.includes("berapa")) {
      return "Untuk harga produk kak, silakan sebutkan nama produknya ya 😊";
    }
    if (lower.includes("ongkir") || lower.includes("kirim") || lower.includes("pengiriman")) {
      return "Untuk pengiriman tersedia JNT/SiCepat kak. Estimasi 2–3 hari sampai ya 📦😊";
    }
    if (lower.includes("stok") || lower.includes("ready") || lower.includes("ada")) {
      return "Stok masih aman kak, bisa langsung dipesan ya ❤️";
    }
    if (lower.includes("cara pakai") || lower.includes("pakai")) {
      return "Cara pakainya cukup dipakai 2× sehari pagi & malam kak ✨";
    }
    if (lower.includes("manfaat") || lower.includes("fungsi") || lower.includes("kegunaan")) {
      return "Manfaat produk ini membantu mencerahkan, melembapkan, dan merawat kulit kak 😊";
    }
    if (lower.includes("cod")) {
      return "Untuk COD saat ini tersedia untuk beberapa wilayah tertentu kak. Boleh sebutkan lokasinya? 😊";
    }
    if (lower.includes("bpom") || lower.includes("aman") || lower.includes("legal")) {
      return "Tenang kak, semua produk kami sudah BPOM dan aman digunakan ✔️";
    }
    if (lower.includes("kulit") || lower.includes("rekomendasi") || lower.includes("cocok")) {
      return "Untuk rekomendasi, boleh kak sebutkan jenis kulit kakak? (Berminyak, kering, sensitif?) 😊";
    }
    if (lower.includes("beli") || lower.includes("pesan")) {
      return "Boleh kak! Untuk pemesanan silakan sebutkan produk yang ingin dibeli ya ❤️";
    }

    return "Baik kak, admin bantu dulu ya. Bisa dijelaskan lebih detail pertanyaannya? 😊";
  };

  const sendMessage = () => {
    if (input.trim() === "") return;

    const userMsg = { from: "user", text: input };
    const reply = { from: "admin", text: getSmartReply(input) };

    setMessages((prev) => [...prev, userMsg, reply]);
    setInput("");
  };

  useEffect(() => {
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  useEffect(() => {
    if (!initialMessage) return;

    const userMsg = { from: "user", text: initialMessage };
    const reply = { from: "admin", text: getSmartReply(initialMessage) };

    setMessages((prev) => [...prev, userMsg, reply]);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
    
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation?.goBack()}
          activeOpacity={0.7}
        >
          <FontAwesome name="chevron-left" size={18} color="#fff" />
        </TouchableOpacity>

        <Ionicons name="person-circle-outline" size={40} color="#fff" />
        <View>
          <Text style={styles.headerTitle}>Admin Support</Text>
          <Text style={styles.headerSubtitle}>Online • Siap membantu 😊</Text>
        </View>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 10 }}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.from === "user" ? styles.userBubble : styles.adminBubble,
            ]}
          >
            <Text
              style={[
                styles.bubbleText,
                item.from === "user" ? styles.userText : styles.adminText,
              ]}
            >
              {item.text}
            </Text>
          </View>
        )}
      />

      <View style={styles.inputRow}>
        <View style={styles.inputContainer}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Tulis pesan..."
            placeholderTextColor="#9e8c76"
            style={styles.input}
          />
        </View>

        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Ionicons name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F1EC" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#C49A6C", 
    paddingTop: 45, 
    paddingBottom: 14,
    paddingHorizontal: 18,
    gap: 12,
    elevation: 4,
  },
  backButton: {
    marginRight: 5,
    padding: 5,
  },
  headerTitle: { fontSize: 18, fontWeight: "800", color: "#fff" },
  headerSubtitle: { fontSize: 12, color: "#f5e9db" },

  bubble: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginVertical: 6,
    marginHorizontal: 12,
    maxWidth: "80%",
    borderRadius: 14,
  },
  userBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#C49A6C",
    borderBottomRightRadius: 6,
  },
  adminBubble: {
    alignSelf: "flex-start",
    backgroundColor: "#fff",
    borderBottomLeftRadius: 6,
    borderWidth: 1,
    borderColor: "#ececec",
  },
  bubbleText: { fontSize: 14, lineHeight: 20 },
  userText: { color: "#fff" },
  adminText: { color: "#333" },

  inputRow: {
    flexDirection: "row",
    paddingVertical: 14,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#e2e2e2",
    alignItems: "center",
    paddingBottom: 22,
  },

  inputContainer: {
    flex: 1,
    backgroundColor: "#FCEFD4", 
    borderRadius: 22,
    paddingHorizontal: 18,
    height: 52,
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5D5BE",
  },

  input: { fontSize: 15, color: "#333" },

  sendBtn: {
    backgroundColor: "#C49A6C", 
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
    elevation: 3,
  },
});