import { useAppNavigation } from "@/app/navigation/useAppNavigation";
import { colors } from "@/shared/constants/colors";
import { customStyles } from "@/shared/styles/customStyles";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const arrowIcon = require("@/../assets/images/icon-arrow.png");

type WeatherLayoutProps = {
  title?: string;
  children: React.ReactNode;
};

export default function WeatherLayout({ title, children }: WeatherLayoutProps) {
  const navigate = useAppNavigation();

  return (
    <SafeAreaView style={{ flex: 1 }} onStartShouldSetResponder={() => false}>
      <LinearGradient
        colors={[colors.bgSecondary, colors.bgAccent]}
        style={{ flex: 1 }}
        start={[1, 0]}
        end={[3, 1]}
        locations={[0, 1]}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <TouchableOpacity onPress={() => navigate.goBack()}>
            <View style={customStyles.navContainer}>
              <Image source={arrowIcon} style={{ width: 24, height: 24 }} />
              <Text style={customStyles.navText}>{title}</Text>
            </View>
          </TouchableOpacity>
          {children}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: "column",
    gap: 20,
  },
});
