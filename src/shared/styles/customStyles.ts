import { StyleSheet } from "react-native";
import { colors } from "../constants/colors";
import { Fonts } from "../constants/fontsConfiguration";

export const customStyles = StyleSheet.create({
  flexRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 0,
    justifyContent: "space-between",
  },

  navContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
  },
  navText: {
    fontSize: 28,
    fontWeight: "400",
    fontStyle: "normal",
    lineHeight: 34,
    letterSpacing: 0.36399999260902405,
    color: colors.textPrimary,
    fontFamily: Fonts.family.secondary,
  },

  shadow: {
    boxShadow: [
      {
        offsetX: 0,
        offsetY: 4,
        blurRadius: 10,
        spreadDistance: 0,
        color: colors.bgDark,
      },
    ],
  },

  boxShadowStrength: {
    boxShadow: [
      {
        offsetX: 0,
        offsetY: 0,
        blurRadius: 8,
        spreadDistance: 0,
        color: colors.textSecondary,
      },
    ],
  },

  textSmall: {
    fontFamily: Fonts.family.regularItalic,
    fontSize: Fonts.size.h6,
    color: colors.textPrimary,
  },

  textBig: {
    fontFamily: Fonts.family.secondary,
    fontSize: Fonts.size.h3,
    color: colors.textPrimary,
  },

  tempImageSize: {
    width: 32,
    height: 32,
  },
});

export const customShadows = (color: string) =>
  StyleSheet.create({
    lightness: {
      boxShadow: `0px 0px 20px 1px ${color}`,
    },
  });
