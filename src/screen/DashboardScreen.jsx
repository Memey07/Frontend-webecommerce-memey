import React, { useState } from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList, Dimensions, Modal, Button, Image } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

export default function DashboardScreen({ navigation }) {

  const topProducts = [
    { id: "1", name: "Wardah Nature Daily", price: 21684, img: require("../../assets/wardah.jpg") },
    { id: "2", name: "Eyeshadow Madam Gie", price: 22541, img: require("../../assets/Eyeshadow.png") },
    { id: "3", name: "Glad2Glow", price: 36792, img: require("../../assets/Glad2Glow.png") },
  ];

  const statistik = [
    { id: "1", month: "Januari", sales: 120 },
    { id: "2", month: "Februari", sales: 150 },
    { id: "3", month: "Maret", sales: 90 },
  ];

  const vouchers = [
    { id: "1", type: "Gratis Ongkir", code: "FREEDEL", desc: "Voucher untuk bebas ongkir semua produk." },
    { id: "2", type: "Diskon", code: "DISKON10", desc: "Potongan 10% untuk semua produk." },
    { id: "3", type: "Diskon", code: "DISKON20", desc: "Potongan 20% untuk produk tertentu." },
  ];

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedVoucher, setSelectedVoucher] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productModalVisible, setProductModalVisible] = useState(false);

  const handleVoucherPress = (voucher) => {
    setSelectedVoucher(voucher);
    setModalVisible(true);
  }

  const handleProductPress = (product) => {
    setSelectedProduct(product);
    setProductModalVisible(true);
  }

  return (
    <SafeAreaView style={styles.container}>
      
      <TouchableOpacity 
        style={styles.customBackButton} 
        onPress={() => navigation?.goBack()}
        activeOpacity={0.7}
      >
        <FontAwesome name="chevron-left" size={18} color="#3b2b22" />
      </TouchableOpacity>

      <Text style={styles.title}>Dashboard</Text>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Statistik Penjualan</Text>
        <FlatList
          data={statistik}
          horizontal
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <LinearGradient
              colors={["#FF9A8B", "#FF6A88"]}
              style={styles.statCard}
            >
              <Text style={styles.statMonth}>{item.month}</Text>
              <Text style={styles.statSales}>{item.sales} Produk Terjual</Text>
            </LinearGradient>
          )}
        />

        <Text style={styles.sectionTitle}>Produk Terlaris</Text>
        <FlatList
          data={topProducts}
          horizontal
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => handleProductPress(item)}>
              <LinearGradient
                colors={["#FF6A88", "#FF99AC"]}
                style={styles.card}
              >
                <Image source={item.img} style={styles.productImgCard} />
                <Text style={styles.cardText}>{item.name}</Text>
                <Text style={styles.cardText}>Rp {item.price.toLocaleString()}</Text>
              </LinearGradient>
            </TouchableOpacity>
          )}
        />

        <Text style={styles.sectionTitle}>Voucher Aktif</Text>
        <FlatList
          data={vouchers}
          horizontal
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => handleVoucherPress(item)}>
              <LinearGradient
                colors={["#43CEA2", "#185A9D"]}
                style={styles.card}
              >
                <FontAwesome name="gift" size={32} color="#fff" />
                <Text style={styles.cardText}>Voucher {item.type}</Text>
                <Text style={styles.cardText}>{item.code}</Text>
              </LinearGradient>
            </TouchableOpacity>
          )}
        />
      </ScrollView>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{selectedVoucher?.code}</Text>
            <Text style={styles.modalDesc}>Tipe: {selectedVoucher?.type}</Text>
            <Text style={styles.modalDesc}>{selectedVoucher?.desc}</Text>
            <Button title="Tutup" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>

      <Modal
        visible={productModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setProductModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Image source={selectedProduct?.img} style={styles.productImg} />
            <Text style={styles.modalTitle}>{selectedProduct?.name}</Text>
            <Text style={styles.modalDesc}>Rp {selectedProduct?.price?.toLocaleString()}</Text>
            <Button title="Tutup" onPress={() => setProductModalVisible(false)} />
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF6F0", paddingHorizontal: 20 },
  
  customBackButton: { 
    marginTop: 50,           
    marginBottom: 15, 
    width: 45, 
    height: 45, 
    borderRadius: 22.5,      
    backgroundColor: "#fff", 
    justifyContent: "center", 
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3 
  },

  title: { fontSize: 28, fontWeight: "900", color: "#3b2b22", marginBottom: 20 },
  sectionTitle: { fontSize: 20, fontWeight: "800", color: "#3b2b22", marginTop: 16, marginBottom: 8 },

  statCard: {
    width: 140,
    height: 100,
    borderRadius: 16,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5
  },
  statMonth: { color: "#fff", fontWeight: "800", fontSize: 16 },
  statSales: { color: "#fff", fontWeight: "600", marginTop: 6, fontSize: 14 },

  card: {
    width: 160,
    height: 180,
    borderRadius: 16,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    elevation: 5
  },
  cardText: { color: "#fff", fontWeight: "700", marginTop: 6, textAlign: "center" },

  productImgCard: { width: 100, height: 100, borderRadius: 12 },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center"
  },
  modalContent: {
    width: width - 60,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    alignItems: "center"
  },
  modalTitle: { fontSize: 20, fontWeight: "900", marginBottom: 12 },
  modalDesc: { fontSize: 16, marginBottom: 6 },
  productImg: { width: 180, height: 180, resizeMode: "contain", marginBottom: 12 }
});