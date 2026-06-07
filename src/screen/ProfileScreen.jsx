import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
  Dimensions,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { FontAwesome } from "@expo/vector-icons"; 

const { width } = Dimensions.get("window");

export default function ProfileScreen({ navigation }) {
  const [editMode, setEditMode] = useState(false);
  const [user, setUser] = useState({
    username: "",
    email: "",
    phone: "",
    photo: null,
  });

  useEffect(() => {
    const loadUser = async () => {
      try {
        const stored = await AsyncStorage.getItem("loggedUser");
        if (stored) setUser(JSON.parse(stored));
      } catch (e) {
        console.error("Gagal mengambil data user", e);
      }
    };
    loadUser();
  }, []);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Izin Ditolak", "Kamu harus memberikan izin akses galeri");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      const updatedUser = { ...user, photo: result.assets[0].uri };
      setUser(updatedUser);
      await AsyncStorage.setItem("loggedUser", JSON.stringify(updatedUser));
    }
  };

  const handleSave = async () => {
    if (!user.username) {
      return Alert.alert("Error", "Username tidak boleh kosong!");
    }
    try {
      await AsyncStorage.setItem("loggedUser", JSON.stringify(user));
      Alert.alert("Berhasil", "Profil berhasil diperbarui!");
      setEditMode(false);
    } catch (e) {
      Alert.alert("Error", "Gagal menyimpan perubahan");
    }
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Apakah anda yakin ingin keluar?", [
      { text: "Batal", style: "cancel" },
      { 
        text: "Keluar", 
        onPress: () => navigation.reset({ index: 0, routes: [{ name: "Login" }] }),
        style: "destructive"
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
     
      <View style={styles.topPattern} />

      <TouchableOpacity 
        style={styles.customBackButton} 
        onPress={() => navigation?.goBack()}
        activeOpacity={0.7}
      >
        <FontAwesome name="chevron-left" size={18} color="#3E2723" />
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.mainContent}>
          
          <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>Profil Saya</Text>
            <Text style={styles.headerSub}>Kelola pengaturan akun Anda</Text>
          </View>

          <View style={styles.glassCard}>
            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.avatarWrapper}
              onPress={editMode ? pickImage : null}
            >
              {user.photo ? (
                <Image source={{ uri: user.photo }} style={styles.avatarImg} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarEmoji}>👤</Text>
                </View>
              )}
              {editMode && (
                <View style={styles.cameraIcon}>
                  <Text style={{ fontSize: 12 }}>📸</Text>
                </View>
              )}
            </TouchableOpacity>

            {editMode ? (
              <View style={styles.editForm}>
                <TextInput
                  style={styles.input}
                  value={user.username}
                  onChangeText={(t) => setUser({ ...user, username: t })}
                  placeholder="Nama Pengguna"
                  placeholderTextColor="#A89486"
                />
                <TextInput
                  style={styles.input}
                  value={user.email}
                  onChangeText={(t) => setUser({ ...user, email: t })}
                  placeholder="Email"
                  keyboardType="email-address"
                  placeholderTextColor="#A89486"
                />
                <TextInput
                  style={styles.input}
                  value={user.phone}
                  onChangeText={(t) => setUser({ ...user, phone: t })}
                  placeholder="No. Telepon"
                  keyboardType="phone-pad"
                  placeholderTextColor="#A89486"
                />
                <TouchableOpacity style={styles.btnSave} onPress={handleSave}>
                  <Text style={styles.btnSaveText}>Simpan Perubahan</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setEditMode(false)}>
                  <Text style={styles.txtCancel}>Batal</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.infoBox}>
                <Text style={styles.nameText}>{user.username || "Anonim"}</Text>
                <Text style={styles.subText}>{user.email || "Email belum ditambahkan"}</Text>
                <Text style={styles.subText}>{user.phone || "No. Telepon belum ada"}</Text>
                
                <TouchableOpacity style={styles.btnEdit} onPress={() => setEditMode(true)}>
                  <Text style={styles.btnEditText}>Edit Akun</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          <View style={styles.menuContainer}>
            <Text style={styles.menuTitle}>Umum</Text>
            
            <View style={styles.gridRow}>
              <TouchableOpacity 
                style={styles.bentoBox}
                onPress={() => navigation.navigate("RiwayatPesanan")}
              >
                <View style={[styles.iconCircle, { backgroundColor: '#EFEBE9' }]}>
                  <Text style={{fontSize: 18}}>🛒</Text>
                </View>
                <Text style={styles.bentoLabel}>Riwayat</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.bentoBox}
                onPress={() => navigation.navigate("Bantuan")}
              >
                <View style={[styles.iconCircle, { backgroundColor: '#D7CCC8' }]}>
                  <Text style={{fontSize: 18}}>🎧</Text>
                </View>
                <Text style={styles.bentoLabel}>Bantuan</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={styles.longMenu} 
              onPress={() => navigation.navigate("PetunjukPenggunaan")}
            >
              <View style={styles.iconCircleSmall}>
                  <Text style={{fontSize: 16}}>📖</Text>
              </View>
              <Text style={styles.longMenuText}>Petunjuk Penggunaan</Text>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.btnLogout} onPress={handleLogout}>
            <Text style={styles.btnLogoutText}>Logout</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF3F0",
  },
  customBackButton: { 
    position: "absolute",
    top: 50,                 
    left: 20, 
    width: 45, 
    height: 45, 
    borderRadius: 22.5,      
    backgroundColor: "#fff", 
    justifyContent: "center", 
    alignItems: "center",
    zIndex: 10,             
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5             
  },
  topPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: width * 0.75, 
    backgroundColor: "#3E2723", 
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
  },
  mainContent: {
    paddingHorizontal: 25,
  },
  headerContainer: {
    marginTop: 70,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  headerSub: {
    fontSize: 14,
    color: "#D7CCC8",
    marginTop: 8,
  },
  glassCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 30,
    padding: 25,
    alignItems: "center",
    marginTop: 60, 
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
  },
  avatarWrapper: {
    marginTop: -75, 
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#EFEBE9",
    borderWidth: 5,
    borderColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  avatarImg: {
    width: "100%",
    height: "100%",
  },
  avatarEmoji: {
    fontSize: 40,
  },
  cameraIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#8D6E63",
    padding: 6,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#FFF",
  },
  infoBox: {
    alignItems: "center",
    marginTop: 10,
    width: "100%",
  },
  nameText: {
    fontSize: 22,
    fontWeight: "800",
    color: "#3E2723",
  },
  subText: {
    fontSize: 14,
    color: "#A1887F",
    marginTop: 2,
  },
  btnEdit: {
    marginTop: 20,
    backgroundColor: "#5D4037",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  btnEditText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  editForm: {
    width: "100%",
    marginTop: 10,
  },
  input: {
    backgroundColor: "#FBF9F8",
    height: 45,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#F1E4DC",
    color: "#3E2723",
  },
  btnSave: {
    backgroundColor: "#8D6E63",
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
  },
  btnSaveText: {
    color: "#FFF",
    fontWeight: "bold",
  },
  txtCancel: {
    textAlign: "center",
    marginTop: 12,
    color: "#BCAAA4",
    fontWeight: "600",
  },
  menuContainer: {
    marginTop: 30,
  },
  menuTitle: {
    fontSize: 12,
    fontWeight: "800",
    color: "#BCAAA4",
    textTransform: "uppercase",
    marginBottom: 15,
    letterSpacing: 2,
  },
  gridRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  bentoBox: {
    backgroundColor: "#FFFFFF",
    width: "47%",
    padding: 15,
    borderRadius: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F1E4DC",
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  bentoLabel: {
    fontWeight: "700",
    color: "#5D4037",
    fontSize: 14,
  },
  longMenu: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    marginTop: 12,
    padding: 15,
    borderRadius: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F1E4DC",
  },
  iconCircleSmall: {
    width: 35,
    height: 35,
    backgroundColor: "#FDF5F2",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  longMenuText: {
    flex: 1,
    fontWeight: "700",
    color: "#5D4037",
    fontSize: 14,
  },
  arrow: {
    fontSize: 20,
    color: "#D7CCC8",
  },
  btnLogout: {
    marginTop: 30,
    backgroundColor: "#FFF",
    height: 55,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FFCCBC",
  },
  btnLogoutText: {
    color: "#D84315",
    fontWeight: "800",
    fontSize: 15,
  },
});