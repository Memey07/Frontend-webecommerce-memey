import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SplashScreen from "../screen/SplashScreen";
import LoginScreen from "../screen/LoginScreen";
import RegisterScreen from "../screen/RegisterScreen";
import ForgotPasswordScreen from "../screen/ForgotPasswordScreen";
import HomeScreen from "../screen/HomeScreen";
import DetailScreen from "../screen/DetailScreen";
import CartScreen from "../screen/CartScreen";
import ChatAdmin from "../screen/ChatAdminScreen";
import CheckoutScreen from "../screen/CheckoutScreen";
import OrderSuccessScreen from "../screen/OrderSuccessScreen";
import ProfileScreen from "../screen/ProfileScreen";
import UbahPesananScreen from "../screen/UbahPesananScreen";
import NotificationsScreen from "../screen/NotificationsScreen";
import PetunjukPenggunaanScreen from "../screen/PetunjukPenggunaanScreen";
import BantuanScreen from "../screen/BantuanScreen";
import RiwayatPesananScreen from "../screen/RiwayatPesanan";
import DashboardScreen from "../screen/DashboardScreen";
import NotificationDetailScreen from "../screen/NotificationDetailScreen";

const Stack = createNativeStackNavigator();

export default function RootStack() {
  return (
    <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Detail" component={DetailScreen} />
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="ChatAdmin" component={ChatAdmin} />
      <Stack.Screen name="UbahPesanan" component={UbahPesananScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="PetunjukPenggunaan" component={PetunjukPenggunaanScreen} />
      <Stack.Screen name="Bantuan" component={BantuanScreen} /> 
      <Stack.Screen name="RiwayatPesanan" component={RiwayatPesananScreen} />
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="NotificationDetail" component={NotificationDetailScreen} />
    </Stack.Navigator>
  );
}
