import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";

export default function CheckoutScreen({ route, navigation }) {
  const { cartItems = [] } = route.params ?? {};

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const [shippingMethod, setShippingMethod] = useState("JNE");
  const [paymentMethod, setPaymentMethod] = useState("Transfer");

  const shippingCost = shippingMethod === "GRATIS" ? 0 : 10000;
  const total = subtotal + shippingCost;

  const shippingOptions = [
    { label: "🚚 JNE", value: "JNE" },
    { label: "📦 J&T", value: "J&T" },
    { label: "🏃‍♂️ SiCepat", value: "SiCepat" },
    { label: "🎁 GRATIS", value: "GRATIS" },
  ];

  const paymentOptions = [
    { label: "💸 Transfer", value: "Transfer" },
    { label: "🟣 OVO", value: "OVO" },
    { label: "🟦 Gopay", value: "Gopay" },
    { label: "💳 Credit Card", value: "Credit Card" },
    { label: "📦 Cash on Delivery (COD)", value: "COD" },
  ];

  const handleCheckout = () => {
    if (!name || !address || !phone) {
      alert("Lengkapi semua data terlebih dahulu");
      return;
    }

    // ==== DATA LENGKAP UNTUK NOTIFIKASI ====
    const newOrder = {
      id: Date.now().toString(),
      orderNumber: Math.floor(Math.random() * 9000) + 1000,
      productName: cartItems[0]?.product?.name || "Produk",
      price: total,      
      buyerName: name,
      address: address,
      phone: phone,
      shippingMethod,
      paymentMethod,
      status: "Diproses",
      time: "Baru saja",
    };

    // MENGIRIM NOTIFIKASI
    navigation.navigate("Notifications", { newOrder });

    // KE HALAMAN SUKSES
    navigation.navigate("OrderSuccess", {
      orderData: {
        name,
        address,
        phone,
        shippingMethod,
        paymentMethod,
        total,
        items: cartItems,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Checkout</Text>

        {/* DATA PEMBELI */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Masukkan Alamat Pengiriman</Text>
          <TextInput
            placeholder="Nama lengkap"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />
          <TextInput
            placeholder="Alamat lengkap"
            value={address}
            onChangeText={setAddress}
            style={styles.input}
          />
          <TextInput
            placeholder="Nomor telepon"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={styles.input}
          />
        </View>

        {/* METODE PENGIRIMAN */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Metode Pengiriman</Text>
          {shippingOptions.map((option, idx) => (
            <TouchableOpacity
              key={idx}
              style={[
                styles.optionBtn,
                shippingMethod === option.value && styles.optionActive,
              ]}
              onPress={() => setShippingMethod(option.value)}
            >
              <Text
                style={[
                  styles.optionText,
                  shippingMethod === option.value && styles.optionTextActive,
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* METODE PEMBAYARAN */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Metode Pembayaran</Text>
          {paymentOptions.map((option, idx) => (
            <TouchableOpacity
              key={idx}
              style={[
                styles.optionBtn,
                paymentMethod === option.value && styles.optionActive,
              ]}
              onPress={() => setPaymentMethod(option.value)}
            >
              <Text
                style={[
                  styles.optionText,
                  paymentMethod === option.value && styles.optionTextActive,
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* RINGKASAN HARGA */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Ringkasan Harga</Text>
          <View style={styles.row}>
            <Text style={styles.rowText}>Subtotal</Text>
            <Text style={styles.rowText}>Rp {subtotal.toLocaleString()}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowText}>Ongkir</Text>
            <Text style={styles.rowText}>Rp {shippingCost.toLocaleString()}</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.row}>
            <Text style={[styles.rowText, styles.totalText]}>Total</Text>
            <Text style={[styles.rowText, styles.totalText]}>
              Rp {total.toLocaleString()}
            </Text>
          </View>
        </View>

        <TouchableOpacity onPress={handleCheckout} style={styles.payBtn}>
          <Text style={styles.payText}>Bayar Sekarang</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F8F8" },
  scroll: { padding: 16, paddingBottom: 50, alignItems: "center" },
  title: { fontSize: 22, fontWeight: "900", marginBottom: 16, color: "#333", textAlign: "center" },
  card: { backgroundColor: "#fff", padding: 16, borderRadius: 12, marginBottom: 16, borderWidth: 1, borderColor: "#eee", width: "90%" },
  sectionTitle: { fontSize: 16, fontWeight: "700", marginBottom: 12, color: "#333", textAlign: "center" },
  input: { backgroundColor: "#f5f5f5", padding: 12, borderRadius: 10, marginBottom: 12, fontSize: 15, borderWidth: 1, borderColor: "#eee" },
  optionBtn: { padding: 12, borderWidth: 1, borderColor: "#eee", borderRadius: 10, marginBottom: 8 },
  optionActive: { borderColor: "#FF5F2D", backgroundColor: "#FFE8DF" },
  optionText: { fontSize: 15, color: "#333", textAlign: "center" },
  optionTextActive: { fontWeight: "700", color: "#FF5F2D" },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  rowText: { fontSize: 15, color: "#333" },
  separator: { height: 1, backgroundColor: "#eee", marginVertical: 10 },
  totalText: { fontWeight: "800", color: "#FF5F2D" },
  payBtn: { backgroundColor: "#FF5F2D", paddingVertical: 14, borderRadius: 10, alignItems: "center", marginTop: 10, width: "90%" },
  payText: { fontSize: 16, fontWeight: "800", color: "#fff" },
});
