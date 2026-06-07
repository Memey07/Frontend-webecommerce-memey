// screens/HomeScreen.jsx
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Alert,
  Platform,
  StatusBar as RNStatusBar,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { FontAwesome } from "@expo/vector-icons";
import ProductCard from "../components/ProductCard";

const { width } = Dimensions.get("window");

const PRODUCTS = [
  { id: "1", name: "Wardah Nature Daily", price: 21684, img: require("../../assets/wardah.jpg"), category: "Facialwash" },
  { id: "2", name: "Eyeshadow Madam Gie", price: 22541, img: require("../../assets/Eyeshadow.png"), category: "Make-up" },
  { id: "3", name: "Glad2Glow", price: 36792, img: require("../../assets/Glad2Glow.png"), category: "Facialwash" },
  { id: "4", name: "SkinTific", price: 143255, img: require("../../assets/serum.jpeg"), category: "Serum" },
  { id: "5", name: "Wardah Renef You", price: 231753, img: require("../../assets/wardah,ungu.png"), category: "Skin paket" },
  { id: "6", name: "Wardah Perfect Bright", price: 210753, img: require("../../assets/wardah,light.jpg"), category: "Skin paket" },
  { id: "7", name: "Go glowing", price: 280951, img: require("../../assets/gglowing.jpg"), category: "Skin paket" },
  { id: "8", name: "Wardah C-Defense", price: 107926, img: require("../../assets/wardahc-defense.jpeg"), category: "Skin paket" },
  { id: "9", name: "Cetaphil", price: 35555, img: require("../../assets/cetaphil.png"), category: "Cleansers" },
  { id: "10", name: "Safi Cleansers", price: 20140, img: require("../../assets/safi cleansers.png"), category: "Cleansers" },
  { id: "11", name: "Scora Cleansers", price: 75000, img: require("../../assets/scora cleansers.png"), category: "Cleansers" },
  { id: "12", name: "Viva Cleansers", price: 7500, img: require("../../assets/viva cleansers.png"), category: "Cleansers" },
  { id: "13", name: "Wardah Cleansers", price: 40000, img: require("../../assets/wardah cleansers.png"), category: "Cleansers" },
  { id: "14", name: "Clean & Clear Cleanser", price: 28000, img: require("../../assets/clean cler cleansers.png"), category: "Cleansers" },
  { id: "15", name: "Hanasui Cleanser", price: 22000, img: require("../../assets/hanasui cleansers.png"), category: "Cleansers" },
  { id: "16", name: "Scarlett Cleanser", price: 55000, img: require("../../assets/scarlet cleansers.png"), category: "Cleansers" },
  { id: "17", name: "Pond's Cleanser", price: 30000, img: require("../../assets/ponds cleansers.png"), category: "Cleansers" },
  { id: "18", name: "Inoskin Cleanser", price: 65000, img: require("../../assets/inoskin cleansers.png"), category: "Cleansers" },
  { id: "19", name: "Garnier Toner", price: 35000, img: require("../../assets/garnier toner.png"), category: "Toner" },
  { id: "20", name: "OMG Toner", price: 25000, img: require("../../assets/omg toner.png"), category: "Toner" },
  { id: "21", name: "Daviena Toner", price: 45000, img: require("../../assets/daviena toner.png"), category: "Toner" },
  { id: "22", name: "Calming Toner", price: 30000, img: require("../../assets/calming toner.png"), category: "Toner" },
  { id: "23", name: "Glad2Glow Toner", price: 52000, img: require("../../assets/glad2glow toner.png"), category: "Toner" },
  { id: "24", name: "Labore Toner", price: 120000, img: require("../../assets/labore toner.png"), category: "Toner" },
  { id: "25", name: "Acnes Toner", price: 28000, img: require("../../assets/acnes toner.jpg"), category: "Toner" },
  { id: "26", name: "Wardah Toner", price: 32000, img: require("../../assets/wardah toner.png"), category: "Toner" },
  { id: "27", name: "Skintific Toner", price: 95000, img: require("../../assets/skintific toner.png"), category: "Toner" },
  { id: "28", name: "Npure Toner", price: 30000, img: require("../../assets/npure toner.png"), category: "Toner" },
  { id: "29", name: "Emina Toner", price: 24000, img: require("../../assets/emina toner.png"), category: "Toner" },
  { id: "30", name: "Scarlet Serum", price: 75000, img: require("../../assets/scarlet serum.png"), category: "Serum" },
  { id: "31", name: "Hanasui Men Serum", price: 30000, img: require("../../assets/hanasui men serum.png"), category: "Serum" },
  { id: "32", name: "Trueve Serum", price: 95000, img: require("../../assets/trueve serum.png"), category: "Serum" },
  { id: "33", name: "Emina Serum", price: 28000, img: require("../../assets/emina serum.png"), category: "Serum" },
  { id: "34", name: "Glass Skin Serum", price: 45000, img: require("../../assets/glass skin serum.png"), category: "Serum" },
  { id: "35", name: "Wardah Serum", price: 60000, img: require("../../assets/wardah serum.png"), category: "Serum" },
  { id: "36", name: "The Clinic Serum", price: 120000, img: require("../../assets/the clinic serum.png"), category: "Serum" },
  { id: "37", name: "Dyn Serum", price: 40000, img: require("../../assets/dyn serum.png"), category: "Serum" },
  { id: "38", name: "Garnier Serum", price: 55000, img: require("../../assets/garnier serum.png"), category: "Serum" },
  { id: "39", name: "The Originote Serum", price: 68000, img: require("../../assets/the originote serum.png"), category: "Serum" },
  { id: "40", name: "Hanasui Serum", price: 25000, img: require("../../assets/hanasui serum.png"), category: "Serum" },
  { id: "41", name: "G2G Serum", price: 52000, img: require("../../assets/g2g serum.png"), category: "Serum" },
  { id: "42", name: "Acnes Moisturizer", price: 28000, img: require("../../assets/acnes mois.png"), category: "Moisturizer" },
  { id: "43", name: "Whitelab Moisturizer", price: 65000, img: require("../../assets/whitelab mois.png"), category: "Moisturizer" },
  { id: "44", name: "Glowshopy Moisturizer", price: 30000, img: require("../../assets/glowsophy mois.png"), category: "Moisturizer" },
  { id: "45", name: "Dyn Moisturizer", price: 35000, img: require("../../assets/dyn mois.png"), category: "Moisturizer" },
  { id: "46", name: "Skin Nice Moisturizer", price: 40000, img: require("../../assets/skin nice mois.png"), category: "Moisturizer" },
  { id: "47", name: "You Moisturizer", price: 55000, img: require("../../assets/you mois.png"), category: "Moisturizer" },
  { id: "48", name: "Wardah Moisturizer", price: 38000, img: require("../../assets/wardah mois.png"), category: "Moisturizer" },
  { id: "49", name: "G2G Moisturizer", price: 52000, img: require("../../assets/g2g mois.png"), category: "Moisturizer" },
  { id: "50", name: "Scarlett", price: 45000, img: require("../../assets/scarlett sunscreen.png"), category: "Sunscreen" },
  { id: "51", name: "Kahf", price: 38000, img: require("../../assets/kahf sunscreen.png"), category: "Sunscreen" },
  { id: "52", name: "Annesa", price: 120000, img: require("../../assets/annesa sunscreen.png"), category: "Sunscreen" },
  { id: "53", name: "Safi", price: 35000, img: require("../../assets/safi sunscreen.png"), category: "Sunscreen" },
  { id: "54", name: "Emina", price: 28000, img: require("../../assets/emina sunscreen.png"), category: "Sunscreen" },
  { id: "55", name: "Pigeon", price: 33000, img: require("../../assets/pigeon sunscreen.png"), category: "Sunscreen" },
  { id: "56", name: "Facetology", price: 65000, img: require("../../assets/facetology sunscreen.png"), category: "Sunscreen" },
  { id: "57", name: "OMG", price: 24000, img: require("../../assets/omg sunscreen.png"), category: "Sunscreen" },
  { id: "58", name: "Skintific", price: 110000, img: require("../../assets/skintific sunscreen.png"), category: "Sunscreen" },
  { id: "59", name: "Azarine", price: 55000, img: require("../../assets/azarine sunscreen.png"), category: "Sunscreen" },
  { id: "60", name: "Wardah", price: 30000, img: require("../../assets/wardah sunscreen.png"), category: "Sunscreen" },
];

const CATEGORIES = ["All", "Cleansers", "Toner", "Serum", "Moisturizer", "Sunscreen", "Skin paket"];

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [notifCount, setNotifCount] = useState(2);
  const [cartItems, setCartItems] = useState([]);

  const filtered = PRODUCTS.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      p.name.toLowerCase().includes(query.toLowerCase())
  );

  const addToCart = (product, quantity = 1) => {
    const existing = cartItems.find((item) => item.product.id === product.id);
    if (existing) {
      setCartItems(
        cartItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { product, quantity }]);
    }
    Alert.alert("Berhasil", `${product.name} ditambahkan ke keranjang`);
  };

  const goToCart = () => {
    navigation.navigate("Cart", {
      cartItems,
      setCartFromHome: setCartItems,
    });
  };

  return (
    <LinearGradient colors={["#FFF6F0", "#FFEDE2"]} style={{ flex: 1 }}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />
      <SafeAreaView
        style={{
          flex: 1,
          paddingTop: Platform.OS === "android" ? RNStatusBar.currentHeight : 0,
        }}
      >
        <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
          
          <View style={styles.top}>
            <Text style={styles.headerText}>Beauty Skincare</Text>

            <Image
              source={require("../../assets/Logo.png")}
              style={styles.logo}
            />

            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => navigation.navigate("Notifications")}
            >
              <View style={{ position: "relative" }}>
                <FontAwesome name="bell" size={20} color="#3b2b22" />
                {notifCount > 0 && <View style={styles.badge} />}
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.featureWrap}>
            <TextInput
              placeholder="Cari produk..."
              style={styles.search}
              value={query}
              onChangeText={setQuery}
            />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginTop: 12, paddingHorizontal: 12 }}
          >
            {CATEGORIES.map((c) => (
              <TouchableOpacity key={c} onPress={() => setCat(c)}>
                <LinearGradient
                  colors={cat === c ? ["#FF8C7A", "#FF5F2D"] : ["#FFF", "#FFF"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[styles.pill, cat === c && styles.pillActive]}
                >
                  <Text
                    style={[styles.pillText, cat === c && { color: "#fff" }]}
                  >
                    {c}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.bannerWrap}>
            <Image
              source={require("../../assets/banner.png")}
              style={styles.banner}
            />
          </View>

          <View style={{ paddingHorizontal: 12, marginTop: 18 }}>
            <Text style={styles.sectionTitle}>Popular</Text>
            <FlatList
              horizontal
              data={filtered}
              keyExtractor={(i) => i.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.popularCard}
                  onPress={() =>
                    navigation.navigate("Detail", { product: item, addToCart })
                  }
                >
                  <Image source={item.img} style={styles.popularImg} />
                  <Text
                    style={{ marginTop: 8, fontWeight: "800", color: "#3b2b22" }}
                  >
                    {item.name}
                  </Text>
                  <Text style={{ marginTop: 4, color: "#8b5a47" }}>
                    Rp {item.price.toLocaleString()}
                  </Text>
                </TouchableOpacity>
              )}
              showsHorizontalScrollIndicator={false}
            />
          </View>

          <View style={{ paddingHorizontal: 12, marginTop: 18 }}>
            <Text style={styles.sectionTitle}>All Products</Text>
            <FlatList
              data={filtered}
              keyExtractor={(i) => i.id}
              numColumns={2}
              columnWrapperStyle={{ justifyContent: "space-between" }}
              renderItem={({ item }) => (
                <ProductCard
                  product={item}
                  onPress={() =>
                    navigation.navigate("Detail", { product: item, addToCart })
                  }
                  addToCart={() => addToCart(item)}
                />
              )}
              scrollEnabled={false}
            />
          </View>
        </ScrollView>

        <View style={styles.bottomNav}>
          <TouchableOpacity onPress={() => navigation.navigate("Home")} style={styles.navItem}>
            <FontAwesome name="home" size={26} color="#3b2b22" />
            <Text style={styles.navText}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate("Dashboard")} style={styles.navItem}>
            <FontAwesome name="tachometer" size={26} color="#3b2b22" />
            <Text style={styles.navText}>Dashboard</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={goToCart} style={styles.navItem}>
            <FontAwesome name="shopping-cart" size={26} color="#3b2b22" />
            <Text style={styles.navText}>Keranjang</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate("Profile")} style={styles.navItem}>
            <FontAwesome name="user" size={26} color="#3b2b22" />
            <Text style={styles.navText}>Profil</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    marginHorizontal: 12,
    marginTop: 12,
    backgroundColor: "#FFF3EB",
    borderRadius: 16,
    elevation: 3,
  },
  headerText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#3b2b22",
    width: 60, 
  },
  logo: { 
    width: 80, 
    height: 30, 
    resizeMode: "contain" 
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "red",
  },
  featureWrap: {
    paddingHorizontal: 12,
    marginTop: 12,
    backgroundColor: "#FFF4EC",
    borderRadius: 16,
    paddingVertical: 8,
    marginHorizontal: 12,
    elevation: 2,
  },
  search: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#EFE6DF",
  },
  pill: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#f0e6e1",
  },
  pillActive: { backgroundColor: "#6b4638" },
  pillText: { color: "#6b4638", fontWeight: "700" },
  bannerWrap: { paddingHorizontal: 12, marginTop: 12 },
  banner: {
    width: width - 24,
    height: 140,
    borderRadius: 16,
    resizeMode: "cover",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#3b2b22",
    marginBottom: 8,
  },
  popularCard: {
    width: 160,
    backgroundColor: "#FFF5F0",
    borderRadius: 16,
    padding: 12,
    marginRight: 12,
    alignItems: "center",
    elevation: 4,
  },
  popularImg: { width: 110, height: 110, resizeMode: "contain" },
  bottomNav: {
    position: "absolute",
    bottom: 12,
    left: 12,
    right: 12,
    height: 70,
    backgroundColor: "#FFF3EB",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderRadius: 20,
    elevation: 5,
    paddingBottom: 10,
  },
  navItem: { alignItems: "center" },
  navText: { fontSize: 12, marginTop: 2, color: "#3b2b22", fontWeight: "600" },
});