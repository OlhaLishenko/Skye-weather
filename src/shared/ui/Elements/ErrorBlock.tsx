import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../../constants/colors";
import { Fonts } from "../../constants/fontsConfiguration";
import { errorAlarm } from "../../constants/textContentent";
import { customShadows } from "../../styles/customStyles";

type ErrorBlockType = {
  message: string;
};

export default function ErrorBlock({ message }: ErrorBlockType) {
  return (
    <View style={styles.container}>
      <Text style={styles.textSmall}>{message}</Text>
      <Text style={styles.textNormal}>{errorAlarm}</Text>
    </View>
  );
}

const baseText = {
  color: colors.textPrimary,
  fontFamily: Fonts.family.regular,
  lineHeight: 24,
  textAlign: "center" as const,
};

const styles = StyleSheet.create({
  container: {
    ...customShadows(colors.errorBorder).lightness,
    backgroundColor: colors.errorBg,
    paddingHorizontal: 30,
    paddingVertical: 20,
    borderColor: colors.errorBorder,
    borderWidth: 1,
    borderRadius: 8,
  },

  textSmall: {
    ...baseText,
    fontSize: 10,
  },

  textNormal: {
    ...baseText,
    fontSize: Fonts.size.h6Small,
  },
});
