import React from "react";
import { StyleSheet } from "react-native";
import Spinner from "react-native-loading-spinner-overlay";
import { colors } from "../../constants/colors";

type LoaderType = {
  loader: boolean;
};

export default function Loader({ loader }: LoaderType) {
  return (
    <Spinner
      visible={loader}
      textContent={"Loading..."}
      textStyle={styles.spinnerTextStyle}
      animation='slide'
      overlayColor={colors.overlayDark}
    />
  );
}

const styles = StyleSheet.create({
  spinnerTextStyle: {
    color: colors.textPrimary,
  },
});
