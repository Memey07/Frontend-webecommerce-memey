import React, { useState } from "react";
import api from '../services/api'; // Sesuaikan path-nya jika perlu
import { ActivityIndicator } from "react-native";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Modal,
  Dimensions,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function DetailScreen({ route, navigation }) {
  const { product } = route.params;
  const [modalVisible, setModalVisible] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const [produkDetail, setProdukDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mengambil ID dari parameter product yang dikirim dari halaman sebelumnya
    const id = product.id; 
    api.get(`/produk/${id}`)
      .then(response => {
        setProdukDetail(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Gagal ambil detail:", error);
        setLoading(false);
      });
  }, [product.id]);
  // Tambahkan pengecekan loading DI ATAS return
  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  if (!produkDetail) return <Text>Produk tidak ditemukan</Text>;

  if (!product) return null;


  const descriptions = {
    1: "Facial wash lembut dari Wardah yang membantu membersihkan kulit dari debu, minyak, dan kotoran sekaligus menjaga kelembapan alami kulit.",
    2: "Eyeshadow Madam Gie dengan warna intens dan tekstur halus, cocok untuk tampilan natural maupun glamor sepanjang hari.",
    3: "Glad2Glow facial wash yang membersihkan wajah secara menyeluruh dan memberikan efek cerah alami tanpa membuat kulit kering.",
    4: "Serum dari SkinTific yang diformulasikan untuk melembapkan, menenangkan kulit, serta membantu mengatasi berbagai permasalahan seperti kusam dan bertekstur.",
    5: "Wardah Renew You skincare set untuk merawat kulit agar tampak lebih kencang, sehat, dan awet muda.",
    6: "Paket Wardah Perfect Bright yang membantu mencerahkan kulit dan meratakan warna kulit secara bertahap.",
    7: "Go Glowing skincare set untuk kulit tampak lebih cerah, lembut, dan glowing alami.",
    8: "Wardah C-Defense mengandung Vitamin C untuk mencerahkan, meratakan warna kulit, dan melindungi dari radikal bebas.",
    9: "Cetaphil cleanser yang terkenal lembut, cocok untuk semua jenis kulit termasuk kulit sensitif dan mudah iritasi.",
    10: "Safi Cleanser yang membersihkan wajah dari minyak dan kotoran sekaligus menjaga kulit tetap lembut dan segar.",
    11: "Scora Cleanser dengan formula lembut untuk menghapus kotoran tanpa membuat kulit terasa ketarik.",
    12: "Viva Cleanser yang cocok untuk semua jenis kulit, membersihkan dengan lembut dan aman digunakan sehari-hari.",
    13: "Wardah Cleanser yang membersihkan makeup, debu, serta polusi sambil menjaga kelembapan kulit.",
    14: "Clean & Clear cleanser untuk kulit berminyak, membantu mengangkat minyak berlebih dan mencegah jerawat.",
    15: "Hanasui Cleanser dengan busa lembut untuk membersihkan wajah dan membuat kulit tampak lebih cerah.",
    16: "Scarlett Cleanser dengan kandungan Glutathione untuk mencerahkan dan membersihkan kulit secara menyeluruh.",
    17: "Pond's Cleanser yang membantu membersihkan wajah serta mencerahkan kulit secara bertahap.",
    18: "Inoskin Cleanser untuk kulit berjerawat yang efektif mengangkat kotoran dan sebum tanpa membuat kulit kering.",
    19: "Garnier Toner untuk menyegarkan wajah, mengecilkan pori, dan memberikan efek cerah alami.",
    20: "OMG Toner menyegarkan kulit sekaligus membantu mengontrol minyak berlebih.",
    21: "Daviena Toner dengan kandungan yang membantu melembapkan, mencerahkan, dan menyehatkan kulit.",
    22: "Calming Toner untuk menenangkan kulit sensitif, iritasi, atau kemerahan.",
    23: "Glad2Glow Toner membantu menghidrasi dan menyeimbangkan pH kulit untuk wajah yang lebih halus dan cerah.",
    24: "Labore Toner premium untuk memperbaiki skin barrier dan menjaga kelembapan sepanjang hari.",
    25: "Acnes Toner khusus untuk kulit berjerawat, membantu mengurangi minyak dan meredakan jerawat.",
    26: "Wardah Toner yang menyegarkan, menghidrasi, dan menyiapkan kulit sebelum memakai skincare lanjutan.",
    27: "Skintific Toner untuk memperbaiki skin barrier, melembapkan, dan menenangkan kulit.",
    28: "Npure Toner dengan kandungan natural seperti Centella untuk menenangkan kulit sensitif atau berjerawat.",
    29: "Emina Toner ringan yang cocok untuk remaja dan pemula skincare, memberikan efek segar dan lembap.",
    30: "Serum Scarlet yang membantu mencerahkan kulit, mengurangi noda hitam, dan meratakan warna kulit.",
    31: "Hanasui Men Serum khusus pria untuk melembapkan dan merawat kulit yang sering terpapar aktivitas luar.",
    32: "Trueve Serum untuk kulit tampak lebih cerah, halus, dan glowing.",
    33: "Emina Serum ringan untuk menghidrasi kulit dan menjaga skin barrier.",
    34: "Glass Skin Serum untuk memberikan efek glowing, lembut, dan cerah seperti kaca.",
    35: "Wardah Serum yang mencerahkan dan membantu mengurangi kusam pada kulit.",
    36: "The Clinic Serum premium dengan formula aktif untuk menghaluskan dan meratakan tekstur kulit.",
    37: "Dyn Serum untuk membantu merawat kulit kusam dan menjaga kelembapan sepanjang hari.",
    38: "Garnier Serum untuk mencerahkan dan mengurangi noda hitam pada kulit.",
    39: "The Originote Serum untuk memperbaiki skin barrier dan menjaga kelembapan kulit.",
    40: "Hanasui Serum dengan harga terjangkau namun efektif mencerahkan dan menghidrasi kulit.",
    41: "G2G Serum yang memberikan efek cerah alami dan memperbaiki masalah kulit ringan.",
    42: "Acnes Moisturizer untuk kulit berjerawat, membantu menenangkan dan melembapkan tanpa membuat wajah berminyak.",
    43: "Whitelab Moisturizer dengan Niacinamide untuk mencerahkan dan melembapkan kulit.",
    44: "Glowshopy Moisturizer untuk membuat kulit tampak lebih glowing dan sehat.",
    45: "Dyn Moisturizer untuk hidrasi maksimal dan cocok digunakan sehari-hari.",
    46: "Skin Nice Moisturizer untuk melembapkan kulit sekaligus menjaga kesehatan skin barrier.",
    47: "You Moisturizer dengan tekstur ringan, mudah meresap, dan memberikan kelembapan tahan lama.",
    48: "Wardah Moisturizer untuk kulit lembap, kenyal, dan tampak sehat sepanjang hari.",
    49: "G2G Moisturizer untuk menghaluskan dan menjaga kelembapan kulit.",
    50: "Scarlett sunscreen untuk melindungi kulit dari sinar UV dan menjaga kulit tetap cerah.",
    51: "Kahf sunscreen khusus pria dengan perlindungan optimal dan tekstur ringan.",
    52: "Annesa sunscreen premium tahan air dan cocok untuk aktivitas luar ruangan.",
    53: "Safi sunscreen dengan perlindungan sinar UV sekaligus menjaga kelembapan kulit.",
    54: "Emina sunscreen ringan dan cocok untuk remaja, mudah diratakan dan tidak lengket.",
    55: "Pigeon sunscreen aman untuk kulit sensitif, termasuk ibu dan anak.",
    56: "Facetology sunscreen dengan perlindungan tinggi serta hasil akhir matte.",
    57: "OMG sunscreen terjangkau dengan tekstur ringan dan cepat meresap.",
    58: "Skintific sunscreen favorit banyak orang dengan perlindungan tinggi dan finish natural.",
    59: "Azarine sunscreen best seller dengan formula ringan, dingin, dan tidak berminyak.",
    60: "Wardah sunscreen untuk melindungi kulit dari sinar matahari dan menjaga kulit tetap sehat."
  };

  const handleAddToCart = async () => {
    try {
      const data = await AsyncStorage.getItem("cartItems");
      const cart = data ? JSON.parse(data) : [];
      const index = cart.findIndex((item) => item.product.id === product.id);
      if (index >= 0) {
        cart[index].quantity += 1;
      } else {
        cart.push({ product, quantity: 1 });
      }
      await AsyncStorage.setItem("cartItems", JSON.stringify(cart));
      Alert.alert("Sukses", `${product.name} ditambahkan ke keranjang`);
    } catch (e) {
      Alert.alert("Error", "Gagal menambahkan ke keranjang");
    }
  };

  const handleProceedToCheckout = () => {
    setModalVisible(false);
    navigation.navigate("Checkout", {
      cartItems: [{ product: produkDetail, quantity: quantity }],
    });
    setQuantity(1);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View>
          <Image source={{ uri: produkDetail.image_url }} style={styles.modalImg} />
          <TouchableOpacity 
            style={styles.customBackButton} 
            onPress={() => navigation.goBack()}
          >
            <FontAwesome name="chevron-left" size={18} color="#3b2b22" />
          </TouchableOpacity>
        </View>

        <View style={styles.contentContainer}>
          <Text style={styles.modalProductName}>{produkDetail.nama_produk}</Text>
          <Text style={styles.modalProductPrice}>Rp {Number(produkDetail.harga).toLocaleString()}</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.infoTitle}>Detail Produk</Text>
          <Text style={styles.desc}>{produkDetail.deskripsi}</Text>

          <View style={styles.iconRow}>
            <TouchableOpacity style={styles.cartButton} onPress={handleAddToCart}>
              <MaterialIcons name="shopping-cart" size={24} color="#fff" />
              <Text style={styles.iconLabel}>Keranjang</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.chatButton}
              onPress={() => navigation.navigate("ChatAdmin")}
            >
              <FontAwesome name="comments" size={24} color="#fff" />
              <Text style={styles.iconLabel}>Chat</Text>
            </TouchableOpacity>
          </View>

          {!modalVisible && (
            <TouchableOpacity
              style={styles.buyBtn}
              onPress={() => setModalVisible(true)}
            >
              <Text style={styles.buyText}>Beli Sekarang</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalBar} />
            
            <View style={styles.modalProductHeader}>
              <Image source={product.img} style={styles.modalImg} />
              <View style={{ flex: 1 }}>
                <Text style={styles.modalProductName} numberOfLines={1}>{product.name}</Text>
                <Text style={styles.modalProductPrice}>Rp {product.price.toLocaleString()}</Text>
              </View>
            </View>

            <View style={styles.modalDivider} />

            <Text style={styles.modalLabel}>Jumlah Pembelian</Text>
            
            <View style={styles.quantityRow}>
              <TouchableOpacity 
                style={[styles.qtyBtn, quantity <= 1 && styles.qtyBtnDisabled]} 
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <FontAwesome name="minus" size={14} color={quantity <= 1 ? "#ccc" : "#fff"} />
              </TouchableOpacity>
              
              <Text style={styles.qtyText}>{quantity}</Text>
              
              <TouchableOpacity 
                style={styles.qtyBtn} 
                onPress={() => setQuantity(quantity + 1)}
              >
                <FontAwesome name="plus" size={14} color="#fff" />
              </TouchableOpacity>
            </View>

            <View style={styles.totalBox}>
              <Text style={styles.totalLabel}>Subtotal</Text>
              <Text style={styles.totalValue}>Rp {(Number(produkDetail.harga) * quantity).toLocaleString()}</Text>
            </View>

            <View style={styles.modalActionRow}>
              <TouchableOpacity 
                style={styles.cancelBtn} 
                onPress={() => {
                  setModalVisible(false);
                  setQuantity(1);
                }}
              >
                <Text style={styles.cancelBtnText}>Batal</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.confirmBtn} 
                onPress={handleProceedToCheckout}
              >
                <Text style={styles.confirmBtnText}>Konfirmasi</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainImage: {
    width: "100%",
    height: 360,
    resizeMode: "cover",
  },
  customBackButton: {
    position: "absolute",
    top: 40,
    left: 20,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  contentContainer: {
    padding: 20,
    backgroundColor: "#fff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
  },
  name: {
    fontSize: 24,
    fontWeight: "900",
    color: "#3b2b22",
  },
  price: {
    marginTop: 8,
    fontWeight: "900",
    fontSize: 20,
    color: "#ff7a00",
  },
  divider: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginVertical: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#3b2b22",
  },
  desc: {
    marginTop: 10,
    color: "#6e584f",
    lineHeight: 22,
    fontSize: 15,
  },
  iconRow: {
    flexDirection: "row",
    marginTop: 25,
    gap: 12,
  },
  cartButton: {
    flex: 1,
    backgroundColor: "#6b4638",
    paddingVertical: 14,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  chatButton: {
    flex: 1,
    backgroundColor: "#8b5a47",
    paddingVertical: 14,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  iconLabel: {
    color: "#fff",
    fontWeight: "700",
    marginLeft: 10,
    fontSize: 15,
  },
  buyBtn: {
    marginTop: 15,
    backgroundColor: "#ff7a00",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    elevation: 4,
  },
  buyText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 17,
    letterSpacing: 0.5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    padding: 25,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    elevation: 25,
  },
  modalBar: {
    width: 50,
    height: 5,
    backgroundColor: "#e0e0e0",
    borderRadius: 10,
    alignSelf: "center",
    marginBottom: 20,
  },
  modalProductHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  modalImg: {
    width: 65,
    height: 65,
    borderRadius: 12,
  },
  modalProductName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#3b2b22",
  },
  modalProductPrice: {
    fontSize: 18,
    fontWeight: "900",
    color: "#ff7a00",
    marginTop: 4,
  },
  modalDivider: {
    height: 1,
    backgroundColor: "#f2f2f2",
    marginVertical: 20,
  },
  modalLabel: {
    fontSize: 14,
    color: "#888",
    textAlign: "center",
    fontWeight: "600",
    marginBottom: 15,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 25,
  },
  qtyBtn: {
    backgroundColor: "#6b4638",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  qtyBtnDisabled: {
    backgroundColor: "#f0f0f0",
  },
  qtyText: {
    fontSize: 24,
    fontWeight: "900",
    marginHorizontal: 35,
    color: "#3b2b22",
  },
  totalBox: {
    backgroundColor: "#fff9f2",
    padding: 15,
    borderRadius: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "#ffe0cc",
  },
  totalLabel: {
    color: "#6e584f",
    fontWeight: "600",
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "900",
    color: "#ff7a00",
  },
  modalActionRow: {
    flexDirection: "row",
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    padding: 16,
    borderRadius: 15,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
  },
  cancelBtnText: {
    color: "#888",
    fontWeight: "700",
  },
  confirmBtn: {
    flex: 2,
    padding: 16,
    borderRadius: 15,
    backgroundColor: "#ff7a00",
    alignItems: "center",
  },
  confirmBtnText: {
    color: "#fff",
    fontWeight: "900",
  },
});