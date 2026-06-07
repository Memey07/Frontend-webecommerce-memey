import React, { useState, useEffect } from "react";
import { 
  SafeAreaView, View, Text, FlatList, Image, StyleSheet, TouchableOpacity, TextInput, Dimensions, Alert, Modal 
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FontAwesome } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function CartScreen({ route, navigation }) {
  const { setCartFromHome } = route.params || {};

  const [cartItems, setCartItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]); 
  const [voucher, setVoucher] = useState("");
  const [discount, setDiscount] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [editQuantity, setEditQuantity] = useState(1);

  useEffect(() => {
    const loadCart = async () => {
      try {
        const data = await AsyncStorage.getItem("cartItems");
        if (data) setCartItems(JSON.parse(data));
      } catch (e) {
        console.log("Error load cart:", e);
      }
    };
    loadCart();
  }, []);

  const saveCart = async (newCart) => {
    try {
      await AsyncStorage.setItem("cartItems", JSON.stringify(newCart));
    } catch (e) {
      console.log("Error save cart:", e);
    }
  };

  useEffect(() => {
    if (setCartFromHome) setCartFromHome(cartItems);
    saveCart(cartItems);
  }, [cartItems]);

  const displayedItems = [...cartItems].reverse();

  const toggleSelectItem = (id) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(prev => prev.filter(pid => pid !== id));
    } else {
      setSelectedItems(prev => [...prev, id]);
    }
  };

  const handleApplyVoucher = () => {
    if (voucher.toUpperCase() === "DISKON10") {
      setDiscount(0.1);
      Alert.alert("Sukses", "Voucher berhasil diterapkan!");
    } else {
      setDiscount(0);
      Alert.alert("Gagal", "Kode voucher tidak valid");
    }
  };

  const handleDeleteItem = (id) => {
    Alert.alert(
      "Hapus Produk",
      "Apakah Anda yakin ingin menghapus produk ini?",
      [
        { text: "Batal", style: "cancel" },
        { 
          text: "Hapus", 
          style: "destructive", 
          onPress: () => {
            const newCart = cartItems.filter(item => item.product.id !== id);
            setCartItems(newCart);
            setSelectedItems(prev => prev.filter(pid => pid !== id));
          } 
        }
      ]
    );
  };

  const openEditModal = (item) => {
    setSelectedItem(item);
    setEditQuantity(item.quantity);
    setModalVisible(true);
  };

  const saveEditQuantity = () => {
    if (editQuantity < 1) {
      Alert.alert("Jumlah minimal 1");
      return;
    }
    const newCart = cartItems.map(item => 
      item.product.id === selectedItem.product.id
        ? { ...item, quantity: editQuantity }
        : item
    );
    setCartItems(newCart);
    setModalVisible(false);
  };

  const selectedCartItems = cartItems.filter(item => selectedItems.includes(item.product.id));
  const subtotal = selectedCartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const total = subtotal - subtotal * discount;

  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      Alert.alert("Pilih produk", "Silakan pilih produk yang ingin dibeli");
      return;
    }

    const itemsToCheckout = [...selectedCartItems];
    const finalTotal = total;

    const remainingItems = cartItems.filter(
      (item) => !selectedItems.includes(item.product.id)
    );

    setCartItems(remainingItems);
    setSelectedItems([]); 
    saveCart(remainingItems);

    navigation.navigate("Checkout", { 
      cartItems: itemsToCheckout, 
      total: finalTotal 
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.headerSticky}>
        <TouchableOpacity 
          style={styles.customBackButton} 
          onPress={() => navigation.goBack()}
        >
          <FontAwesome name="chevron-left" size={18} color="#3b2b22" />
        </TouchableOpacity>
        
        <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>Keranjang Saya</Text>
        </View>

        <View style={{ width: 45 }} />
      </View>

      <FlatList
        data={displayedItems}
        keyExtractor={item => item.product.id}
        renderItem={({ item }) => {
          const isSelected = selectedItems.includes(item.product.id);
          return (
            <View style={styles.itemCard}>
              <TouchableOpacity 
                style={styles.checkbox}
                onPress={() => toggleSelectItem(item.product.id)}
              >
                <View style={[
                  styles.checkboxInner,
                  { backgroundColor: isSelected ? "#FF6B00" : "#fff" }
                ]} />
              </TouchableOpacity>

              <Image source={item.product.img} style={styles.img} />

              <View style={{ marginLeft: 16, flex: 1 }}>
                <Text style={styles.name}>{item.product.name}</Text>
                <Text style={styles.price}>Rp {item.product.price.toLocaleString()}</Text>
                <Text>Jumlah: {item.quantity}</Text>
                <Text>
                  Subtotal: <Text style={{ fontWeight: "700" }}>Rp {(item.product.price * item.quantity).toLocaleString()}</Text>
                </Text>

                <View style={styles.actionContainer}>
                  <TouchableOpacity 
                    style={[styles.actionBtn, { backgroundColor: "#FF6B00" }]}
                    onPress={() => handleDeleteItem(item.product.id)}
                  >
                    <Text style={styles.actionText}>Hapus</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={[styles.actionBtn, { backgroundColor: "#8b5a47" }]}
                    onPress={() => openEditModal(item)}
                  >
                    <Text style={styles.actionText}>Ubah</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={<Text style={styles.emptyText}>Keranjang kosong</Text>}
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.footer}>
        <View style={styles.voucherRow}>
          <TextInput 
            style={styles.voucherInput}
            placeholder="Masukkan kode voucher"
            value={voucher}
            onChangeText={setVoucher}
          />
          <TouchableOpacity style={styles.applyBtn} onPress={handleApplyVoucher}>
            <Text style={styles.applyText}>Terapkan</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.totalRow}>
          <View>
            <Text style={styles.totalLabel}>Total</Text>
            {discount > 0 && <Text style={styles.discountText}>Diskon: {discount * 100}%</Text>}
            <Text style={styles.totalPrice}>Rp {total.toLocaleString()}</Text>
          </View>
          <TouchableOpacity 
            style={[styles.checkoutBtn, { opacity: selectedItems.length === 0 ? 0.4 : 1 }]}
            onPress={handleCheckout}
            disabled={selectedItems.length === 0}
          >
            <Text style={styles.checkoutText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalHeader}>Ubah Pesanan</Text>
            <Text>{selectedItem?.product.name}</Text>
            <TextInput
              style={styles.modalInput}
              keyboardType="numeric"
              value={editQuantity.toString()}
              onChangeText={(t) => setEditQuantity(Number(t))}
            />
            <View style={styles.modalActionRow}>
              <TouchableOpacity style={[styles.modalBtn, { backgroundColor: "#FF3B30" }]} onPress={() => setModalVisible(false)}>
                <Text style={styles.modalBtnText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalBtn, { backgroundColor: "#8b5a47" }]} onPress={saveEditQuantity}>
                <Text style={styles.modalBtnText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8F8",
  },
  headerSticky: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: "#F8F8F8",
    paddingHorizontal: 20,
    paddingTop: 45,
    paddingBottom: 15,
    flexDirection: "row",
    alignItems: "center",
  },
  customBackButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: "#8b5a47",
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 110,
    paddingBottom: 220,
  },
  itemCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 5,
    alignItems: "center",
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#FF6B00",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  checkboxInner: {
    width: 16,
    height: 16,
    borderRadius: 4,
  },
  img: {
    width: 90,
    height: 90,
    borderRadius: 16,
  },
  name: {
    fontWeight: "700",
    fontSize: 16,
    color: "#3b2b22",
  },
  price: {
    color: "#FF6B00",
    fontWeight: "700",
    marginVertical: 4,
  },
  actionContainer: {
    flexDirection: "row",
    marginTop: 8,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 12,
    alignItems: "center",
    marginRight: 4,
  },
  actionText: {
    color: "#fff",
    fontWeight: "700",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 15,
  },
  voucherRow: {
    flexDirection: "row",
    marginBottom: 12,
  },
  voucherInput: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#eee",
    marginRight: 8,
  },
  applyBtn: {
    backgroundColor: "#8b5a47",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  applyText: {
    color: "#fff",
    fontWeight: "700",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 14,
    color: "#999",
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: "900",
    color: "#3b2b22",
  },
  checkoutBtn: {
    backgroundColor: "#FF6B00",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 16,
  },
  checkoutText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: width - 60,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
  },
  modalHeader: {
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 12,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 10,
    marginTop: 12,
    textAlign: "center",
  },
  modalActionRow: {
    flexDirection: "row",
    marginTop: 12,
  },
  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    marginHorizontal: 4,
  },
  modalBtnText: {
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 100,
    fontSize: 18,
    color: "#555",
  },
  discountText: {
    color: "green",
    fontSize: 12,
    fontWeight: "600",
  }
});