import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  TouchableOpacity
} from "react-native";
import { FontAwesome } from "@expo/vector-icons"; 

const { height } = Dimensions.get("window");

export default function PetunjukPenggunaScreen({ navigation }) { 
  const steps = [
    { id: "01", title: "Cari Produk", desc: "Temukan skincare favorit di menu pencarian." },
    { id: "02", title: "Pilih Kategori", desc: "Filter produk sesuai dengan jenis kulit Anda." },
    { id: "03", title: "Tambah Keranjang", desc: "Klik ikon keranjang untuk memesan produk." },
    { id: "04", title: "Checkout", desc: "Selesaikan pembayaran untuk memproses pesanan." },
  ];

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
        <Text style={styles.headerEmoji}>📖</Text>
        <Text style={styles.title}>Panduan Pengguna</Text>
        <Text style={styles.subtitle}>Ikuti langkah mudah berbelanja</Text>
      </View>

      <View style={styles.content}>
        {steps.map((item, index) => (
          <View key={index} style={styles.stepRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.id}</Text>
            </View>
            <View style={styles.textWrapper}>
              <Text style={styles.stepTitle}>{item.title}</Text>
              <Text style={styles.stepDesc}>{item.desc}</Text>
            </View>
          
            {index !== steps.length - 1 && <View style={styles.connector} />}
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <View style={styles.infoCard}>
          <Text style={styles.infoText}>
            Butuh panduan visual? Lihat video tutorial di website kami.
          </Text>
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
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
  },
  headerEmoji: {
    fontSize: 40,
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
    marginTop: 5,
  },
  content: {
    flex: 3,
    paddingHorizontal: 30,
    paddingVertical: 30,
    justifyContent: "space-between", 
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },
  badge: {
    width: 45,
    height: 45,
    backgroundColor: "#8D6E63",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 20,
    zIndex: 2,
  },
  badgeText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  textWrapper: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#3E2723",
  },
  stepDesc: {
    fontSize: 12,
    color: "#8D6E63",
    marginTop: 2,
  },
  connector: {
    position: "absolute",
    left: 21,
    top: 45,
    width: 2,
    height: height * 0.06, 
    backgroundColor: "#D7CCC8",
    zIndex: 1,
  },
  footer: {
    flex: 0.8,
    paddingHorizontal: 30,
    justifyContent: "center",
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#F1E4DC",
    alignItems: "center",
  },
  infoText: {
    fontSize: 12,
    color: "#5D4037",
    textAlign: "center",
    fontStyle: "italic",
  },
});