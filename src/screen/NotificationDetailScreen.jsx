import React from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";

export default function NotificationDetailScreen({ route }) {
  const { detail } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Detail Pesanan</Text>

      <View style={styles.box}>
        <Text style={styles.label}>Nomor Pesanan</Text>
        <Text style={styles.value}>#{detail.orderNumber}</Text>

        <Text style={styles.label}>Produk</Text>
        <Text style={styles.value}>{detail.productName}</Text>

        <Text style={styles.label}>Status</Text>
        <Text style={styles.value}>{detail.status}</Text>

        <Text style={styles.label}>Total Pembayaran</Text>
        <Text style={styles.total}>Rp {detail.total.toLocaleString()}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#FFF6F0" },
  title: {
    fontSize: 22,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 20,
    color: "#3b2b22",
  },
  box: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#f1d5c9",
  },
  label: { fontSize: 15, fontWeight: "700", marginTop: 10 },
  value: { fontSize: 16, marginTop: 3 },
  total: { fontSize: 18, fontWeight: "900", color: "#FF5F2D", marginTop: 5 },
});
