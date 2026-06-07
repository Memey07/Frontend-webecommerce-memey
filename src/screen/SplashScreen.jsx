import React, { useEffect, useRef } from "react";
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  Animated, 
  Easing, 
  StatusBar, 
  Dimensions 
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

export default function SplashScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current; 
  const slideAnim = useRef(new Animated.Value(20)).current; 
  const pulseAnim = useRef(new Animated.Value(1)).current; 

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1200,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.08,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    const timer = setTimeout(() => navigation.replace("Login"), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar 
        barStyle="dark-content" 
        translucent 
        backgroundColor="transparent" 
      />

      <LinearGradient
        colors={["#FAF3E8", "#E9D8C3", "#D7BFA4"]}
        style={styles.background}
      />

      <View style={[styles.circle, styles.circle1]} />
      <View style={[styles.circle, styles.circle2]} />
      <View style={[styles.circle, styles.circle3]} />

      <View style={styles.content}>
    
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <Image 
            source={require("../../assets/Logo.png")} 
            style={styles.logo} 
          />
        </Animated.View>

        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            alignItems: "center",
            marginTop: 25,
          }}
        >
          <Text style={styles.brand}>BEAUTY SKINCARE</Text>
          <Text style={styles.tagline}>Glow With Confidence</Text>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  circle: {
    position: "absolute",
    borderRadius: 999,
  },
  circle1: {
    top: -40,
    right: -40,
    width: 220,
    height: 220,
    backgroundColor: "#D9BC9F",
  },
  circle2: {
    top: 30,
    right: -60,
    width: 180,
    height: 180,
    backgroundColor: "#C9A98B",
    opacity: 0.5,
  },
  circle3: {
    top: -70,
    right: 90,
    width: 160,
    height: 160,
    backgroundColor: "#E3CCB3",
    opacity: 0.7,
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 160,
    height: 160,
    resizeMode: "contain",
    backgroundColor: "transparent",
  },
  brand: {
    fontSize: 32,
    fontWeight: "800",
    color: "#4C2E1E",
    letterSpacing: 2,
    textAlign: "center",
  },
  tagline: {
    fontSize: 16,
    color: "#826C58",
    fontWeight: "500",
    marginTop: 5,
    letterSpacing: 1,
    textAlign: "center",
  },
});