import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Platform,
  StatusBar as RNStatusBar,
  Alert,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function NotificationsScreen({ route }) {
  const [orders, setOrders] = useState([]);
  const STORAGE_KEY = "notifications";

  const saveNotifications = async (newData) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    } catch (e) {
      console.log("Error save notif:", e);
    }
  };

  const loadNotifications = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        const normalized = parsed.map(it => ({
          ...it,
          id: it.id?.toString() ?? Date.now().toString() + Math.random().toString(),
          showDetail: it.showDetail ?? false,
          status: it.status ?? "Diproses",
        }));
        setOrders(normalized);
      }
    } catch (e) {
      console.log("Error load notif:", e);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  useEffect(() => {
    if (route?.params?.newOrder) {
      const order = route.params.newOrder;
    
      const now = new Date();
      const dateString = now.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
      const timeString = now.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      });
      const formattedDate = `${dateString} ${timeString}`;

      const newNotif = {
        ...order,
        showDetail: false,
        status: "Diproses",
        time: formattedDate, 
        id: order.id?.toString() ?? Date.now().toString(),
      };

      const mergeNewOrder = async () => {
        try {
          const storedData = await AsyncStorage.getItem(STORAGE_KEY);
          let currentList = [];
          if (storedData) currentList = JSON.parse(storedData);

          const isExist = currentList.some(item => item.id === newNotif.id);
          if (!isExist) {
            const updatedList = [newNotif, ...currentList];
            setOrders(updatedList);
            await saveNotifications(updatedList);
          }
        } catch (e) {
          console.log("Error merging new order:", e);
        }
      };

      mergeNewOrder();
    }
  }, [route?.params?.newOrder]);

  useEffect(() => {
    const interval = setInterval(() => {
      setOrders(prevOrders => {
        const updated = prevOrders.map(order => {
          if (order.status === "Diproses") return { ...order, status: "Dikemas" };
          if (order.status === "Dikemas") return { ...order, status: "Dikirim" };
          if (order.status === "Dikirim") return { ...order, status: "Selesai" };
          return order;
        });
        saveNotifications(updated);
        return updated;
      });
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const toggleDetail = (id) => {
    setOrders(prevOrders => {
      const updated = prevOrders.map(item =>
        item.id === id ? { ...item, showDetail: !item.showDetail } : item
      );
      saveNotifications(updated);
      return updated;
    });
  };

  const deleteNotification = (id) => {
    setOrders(prevOrders => {
      const filtered = prevOrders.filter(item => item.id !== id);
      saveNotifications(filtered);
      return filtered;
    });
  };

  const cancelOrder = (id) => {
    setOrders(prevOrders => {
      const updated = prevOrders.map(item => {
        if (item.id === id) {
          if (item.status === "Dikirim" || item.status === "Selesai") {
            Alert.alert(
              "Pesanan Tidak Bisa Dibatalkan",
              "Pesanan sudah dikirim atau selesai, tidak bisa dibatalkan"
            );
            return item;
          } else {
            return { ...item, status: "Dibatalkan" };
          }
        }
        return item;
      });
      saveNotifications(updated);
      return updated;
    });
  };

  const renderItem = ({ item }) => (
    <View style={styles.notifCard}>
      <TouchableOpacity
        style={{ flex: 1, flexDirection: "row", alignItems: "flex-start" }}
        onPress={() => toggleDetail(item.id)}
      >
        <FontAwesome name="bell" size={24} color="#FF5F2D" style={{ marginRight: 12 }} />
        <View style={{ flex: 1 }}>
          <Text style={styles.notifTitle}>
            Pesanan #{item.orderNumber}: {item.productName}
          </Text>
          <Text style={[
            styles.notifStatus, 
            { color: item.status === "Dibatalkan" ? "#b33a3a" : "#FF5F2D" }
          ]}>
            {item.status}
          </Text>
          <Text style={styles.notifTime}>{item.time}</Text>

          {item.showDetail && (
            <View style={{ marginTop: 8 }}>
              <Text style={styles.detailText}>Total: Rp {item.price?.toLocaleString("id-ID")}</Text>
              <Text style={styles.detailText}>Nama: {item.buyerName}</Text>
              <Text style={styles.detailText}>Alamat: {item.address}</Text>
              <Text style={styles.detailText}>No HP: {item.phone}</Text>

              <TouchableOpacity style={styles.cancelBtn} onPress={() => cancelOrder(item.id)}>
                <Text style={styles.cancelBtnText}>Batalkan Pesanan</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => deleteNotification(item.id)}>
        <FontAwesome name="trash" size={22} color="#b33a3a" style={{ marginLeft: 10 }} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#FFF6F0",
        paddingTop: Platform.OS === "android" ? RNStatusBar.currentHeight : 0,
      }}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifikasi Pesanan</Text>
      </View>
      <FlatList
        data={orders}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 20 }}>Belum ada notifikasi</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 16,
    backgroundColor: "#FFF3EB",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E7D7C8",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#3b2b22",
  },
  notifCard: {
    backgroundColor: "#FFF5F0",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 3,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  notifTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#3b2b22",
    flex: 1,
  },
  notifStatus: {
    fontSize: 14,
    fontWeight: "600",
  },
  notifTime: {
    fontSize: 12,
    color: "#8b5a47",
    marginTop: 2,
  },
  detailText: {
    fontSize: 13,
    color: "#3b2b22",
    marginBottom: 4,
  },
  cancelBtn: {
    marginTop: 8,
    padding: 8,
    backgroundColor: "#FF5F2D",
    borderRadius: 8,
    alignItems: "center",
  },
  cancelBtnText: {
    color: "#fff",
    fontWeight: "700",
  },
});