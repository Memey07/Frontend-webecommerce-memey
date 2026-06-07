import React from "react";
import { TouchableOpacity, View, Text, Image, StyleSheet } from "react-native";

export default function ProductCard({ product, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={product.img} style={styles.image} />
      <View style={{ padding: 10 }}>
        <Text numberOfLines={2} style={styles.title}>{product.name}</Text>
        <Text style={styles.price}>Rp {product.price.toLocaleString()}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { width: "48%", backgroundColor: "#fff", borderRadius: 14, overflow: "hidden", marginBottom: 12, elevation: 3 },
  image: { width: "100%", height: 140, resizeMode: "cover", backgroundColor: "#efe1d7" },
  title: { fontWeight: "800", fontSize: 14 },
  price: { marginTop: 6, color: "#8b5a47", fontWeight: "900" },
});
