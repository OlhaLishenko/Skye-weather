import { useMenuButtonNavigation } from "@/features/weather/model/useMenuButtonNavigation";
import { colors } from "@/shared/constants/colors";
import { Icons } from "@/shared/constants/icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

export default function BottomBarControls() {
  const { navigateToForecast, navigateToMap, navigateToFavorites } =
    useMenuButtonNavigation();
  const BAR_BUTTONS = [
    {
      icon: Icons.MenuIcon,
      title: "Forecast page",
      onPress: navigateToForecast,
    },
    {
      icon: Icons.MapIcon,
      title: "Map page",
      onPress: navigateToMap,
    },
  ];

  return (
    <View style={styles.wrapper}>
      <Icons.BgManu style={styles.iconContainer} />
      <View style={styles.bottomBarContent}>
        {BAR_BUTTONS.map((button) => (
          <TouchableOpacity
            key={button.title}
            style={styles.icon}
            onPress={button.onPress}
            accessible
          >
            <button.icon
              accessibilityLabel={button.title}
              accessibilityRole='button'
            />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.btnAdd}
        onPress={navigateToFavorites}
        accessible={true}
      >
        <View style={styles.btnContainer}>
          <Icons.AddIcon
            width={40}
            height={40}
            color={colors.bgSecondary}
            style={{ padding: 10 }}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },

  iconContainer: {
    height: 100,
    position: "relative",
    width: "100%",
    bottom: -1,
  },
  icon: {
    width: 50,
    height: 50,
  },

  bottomBarContent: {
    marginInline: 25,
    position: "absolute",
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  btnAdd: {
    position: "absolute",
  },

  btnContainer: {
    backgroundColor: "#fff",
    width: 60,
    height: 60,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    boxShadow:
      "rgba(0, 0, 0, 0.09) 0px 2px 1px, rgba(0, 0, 0, 0.09) 0px 4px 2px, rgba(0, 0, 0, 0.09) 0px 8px 4px, rgba(0, 0, 0, 0.09) 0px 16px 8px, rgba(0, 0, 0, 0.09) 0px 32px 16px",
  },
});
