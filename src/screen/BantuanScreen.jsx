import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  SafeAreaView
} from "react-native";
import { FontAwesome } from "@expo/vector-icons"; 

export default function BantuanScreen({ navigation }) { 
  const helpOptions = [
    { icon: "🌐", title: "Koneksi", desc: "Pastikan internet stabil" },
    { icon: "🔄", title: "Muat Ulang", desc: "Tutup dan buka aplikasi" },
    { icon: "🧹", title: "Cache", desc: "Bersihkan data aplikasi" },
    { icon: "🚀", title: "Update", desc: "Gunakan versi terbaru" },
  ];

  const handleEmail = () => {
    Linking.openURL('mailto:support@kopi.com');
  };

  return (
    <SafeAreaView style={styles.container}>
      
      <TouchableOpacity 
        style={styles.customBackButton} 
        onPress={() => navigation?.goBack()}
        activeOpacity={0.7}
      >
        <FontAwesome name="chevron-left" size={18} color="#3E2723" />
      </TouchableOpacity>

      <View style={styles.header}>
        <View style={styles.iconHeader}>
          <Text style={{ fontSize: 35 }}>🎧</Text>
        </View>
        <Text style={styles.title}>Pusat Bantuan</Text>
        <Text style={styles.subtitle}>Solusi cepat kendala Anda</Text>
      </View>

      <View style={styles.content}>
        {helpOptions.map((item, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.iconCircle}>
              <Text style={{ fontSize: 20 }}>{item.icon}</Text>
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDesc}>{item.desc}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <View style={styles.contactBox}>
          <Text style={styles.contactText}>Butuh bantuan lebih lanjut?</Text>
          <TouchableOpacity style={styles.btnContact} onPress={handleEmail}>
            <Text style={styles.btnContactText}>Hubungi Admin</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF3F0",
  },
  customBackButton: { 
    position: "absolute",
    top: 50,                 
    left: 20, 
    width: 45, 
    height: 45, 
    borderRadius: 22.5,      
    backgroundColor: "#fff", 
    justifyContent: "center", 
    alignItems: "center",
    zIndex: 10,             
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5             
  },
  header: {
    flex: 1.2, 
    backgroundColor: "#3E2723",
    justifyContent: "center",
    alignItems: "center",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  iconHeader: {
    width: 70,
    height: 70,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  subtitle: {
    fontSize: 13,
    color: "#D7CCC8",
    marginTop: 4,
  },
  content: {
    flex: 2, 
    paddingHorizontal: 25,
    paddingTop: 30,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 18,
    marginBottom: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F1E4DC",
  },
  iconCircle: {
    width: 40,
    height: 40,
    backgroundColor: "#FDF5F2",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#3E2723",
  },
  cardDesc: {
    fontSize: 12,
    color: "#8D6E63",
  },
  footer: {
    flex: 1, 
    paddingHorizontal: 25,
    justifyContent: "center",
  },
  contactBox: {
    padding: 20,
    backgroundColor: "#EFEBE9",
    borderRadius: 20,
    alignItems: "center",
  },
  contactText: {
    fontSize: 13,
    color: "#5D4037",
    marginBottom: 10,
    fontWeight: "600",
  },
  btnContact: {
    backgroundColor: "#8D6E63",
    paddingVertical: 12,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },
  btnContactText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 14,
  },
});