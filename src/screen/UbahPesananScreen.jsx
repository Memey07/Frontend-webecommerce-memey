import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";

export default function UbahPesananScreen({ route, navigation }) {
  const { cartItems = [] } = route.params ?? {};

  const [items, setItems] = useState(
    cartItems.map((item, index) => ({
      ...item,
      id: item.id ?? `${index}-${Date.now()}`,
      quantity: item.quantity ?? 1,
    }))
  );

  const increaseQty = (id) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, quantity: it.quantity + 1 } : it
      )
    );
  };

  const decreaseQty = (id) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id && it.quantity > 1
          ? { ...it, quantity: it.quantity - 1 }
          : it
      )
    );
  };

  const deleteItem = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Ubah Pesanan</Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => decreaseQty(item.id)}
              >
                <Text style={styles.qtyText}>–</Text>
              </TouchableOpacity>

              <Text style={styles.qtyLabel}>{item.quantity}</Text>

              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => increaseQty(item.id)}
              >
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.price}>
              Rp {item.price.toLocaleString()}
            </Text>

            <TouchableOpacity
              onPress={() => deleteItem(item.id)}
              style={styles.deleteBtn}
            >
              <Text style={styles.deleteText}>Hapus Produk</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.btn}
      >
        <Text style={styles.btnText}>Simpan Perubahan</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  title: {
    fontSize: 20,
    fontWeight: "800",
    padding: 16,
    color: "#333",
  },
  card: {
    backgroundColor: "#f9f9f9",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#eee",
  },
  name: { fontSize: 16, fontWeight: "700", color: "#333" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
  },
  qtyText: {
    fontSize: 20,
    fontWeight: "900",
    color: "#333",
  },
  qtyLabel: {
    fontSize: 16,
    fontWeight: "700",
    marginHorizontal: 12,
  },
  price: {
    fontWeight: "700",
    color: "#FF5F2D",
    marginTop: 6,
    fontSize: 15,
  },
  deleteBtn: {
    marginTop: 10,
    alignSelf: "flex-start",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: "#FF3B30",
  },
  deleteText: {
    color: "#fff",
    fontWeight: "700",
  },
  btn: {
    backgroundColor: "#FF5F2D",
    padding: 14,
    borderRadius: 10,
    margin: 16,
  },
  btnText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },
});
