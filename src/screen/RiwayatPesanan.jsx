import React, { useState, useEffect } from "react";
import { SafeAreaView, View, Text, FlatList, StyleSheet, Platform, StatusBar as RNStatusBar } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function RiwayatPesananScreen() {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    try {
      const data = await AsyncStorage.getItem("notifications");
      if (data) {
        const parsed = JSON.parse(data);
        // filter pesanan yang sudah selesai
        const completed = parsed.filter(order => order.status === "Selesai");
        setOrders(completed);
      }
    } catch (e) {
      console.log("Error load orders:", e);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F6EEE8", paddingTop: Platform.OS === "android" ? RNStatusBar.currentHeight : 0, padding: 16 }}>
      <Text style={styles.header}>Riwayat Pesanan</Text>

      {orders.length === 0 ? (
        <View style={styles.empty}>
          <Text style={{ color: "#666" }}>Belum ada pesanan selesai</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.product}>{item.productName}</Text>
              <Text style={styles.date}>Tanggal: {item.time}</Text>
              <Text style={styles.total}>Total: Rp {item.price.toLocaleString()}</Text>
              <Text style={[styles.status, { color: "green" }]}>
                Status: {item.status}
              </Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { fontSize: 24, fontWeight: "900", color: "#6b4638", marginBottom: 12 },
  card: { 
    backgroundColor: "#fff", 
    padding: 16, 
    borderRadius: 16, 
    marginBottom: 12, 
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3
  },
  product: { fontSize: 18, fontWeight: "700", color: "#3b2b22" },
  date: { fontSize: 14, color: "#666", marginTop: 4 },
  total: { fontSize: 14, color: "#8b5a47", marginTop: 4 },
  status: { fontSize: 14, fontWeight: "700", marginTop: 6 },
  empty: { flex: 1, justifyContent: "center", alignItems: "center", marginTop: 50 }
});
