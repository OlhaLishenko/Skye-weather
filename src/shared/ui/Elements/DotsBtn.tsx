import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { colors } from "../../constants/colors";
import Dot from "./Dot";

type DotsBtnType = {
  handleShowDelBtn: () => void;
};

export default function DotsBtn({ handleShowDelBtn }: DotsBtnType) {
  return (
    <TouchableOpacity
      style={styles.btnContainer}
      onPress={handleShowDelBtn}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      <View style={{ flexDirection: "column", gap: 2 }}>
        {Array.from({ length: 3 }, (_, i) => (
          <Dot color={colors.textSecondary} key={i} />
        ))}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btnContainer: {
    marginLeft: 25,
    justifyContent: "center",
    alignItems: "center",
  },
});
