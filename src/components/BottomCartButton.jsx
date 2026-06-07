import React from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";

export default function BottomCartButton({ onPress }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.cartBtn} onPress={onPress}>
        <Text style={{ color: "#fff", fontSize: 20 }}>🛒</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: "absolute", left: 0, right: 0, bottom: 18, alignItems: "center" },
  cartBtn: { width: 66, height: 66, borderRadius: 33, backgroundColor: "#6b4638", alignItems: "center", justifyContent: "center", elevation: 6 },
});
