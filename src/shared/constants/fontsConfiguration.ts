import { StyleSheet } from "react-native";
import { colors } from "./colors";
import { fonts } from "./fonts";

export const Fonts = {
  family: {
    regular: fonts.dmSantStatic.fontFamily,
    regularItalic: fonts.dmSantItalic.fontFamily,
    secondary: fonts.bricolade.fontFamily,
  },
  size: {
    h1: 52,
    h2: 32,
    h3: 28,
    h4: 20,
    h5: 18,
    h6: 16,
    h6ExtraSmall: 14,
  },
};

export const Typography = StyleSheet.create({
  secondary: {
    color: colors.textPrimary,
    fontFamily: Fonts.family.regular,
    fontSize: 20,
    fontWeight: "400",
  },

  big: {
    color: colors.textPrimary,
    fontFamily: Fonts.family.regular,
    fontSize: Fonts.size.h2,
    fontWeight: "400",
  },

  bigSecondary: {
    color: colors.textPrimary,
    fontFamily: Fonts.family.regular,
    fontSize: 84,
    fontWeight: "400",
  },

  medium: {
    fontSize: 15,
    fontWeight: "600",
    lineHeight: 21,
    color: colors.textPrimary,
    fontFamily: Fonts.family.secondary,
  },

  regular: {
    fontSize: 25,
    fontWeight: "600",
    lineHeight: 21,
    color: colors.textPrimary,
    fontFamily: Fonts.family.secondary,
  },

  smallGrey: {
    fontFamily: fonts.dmSantStatic.fontFamily,
    fontSize: 15,
    fontWeight: "800",
    textAlign: "right",
    color: colors.textSecondary,
  },
});
