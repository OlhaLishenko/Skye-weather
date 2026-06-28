import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../../constants/colors";
import { Fonts } from "../../constants/fontsConfiguration";
import { modalMapTitle } from "../../constants/variables";

type PopupType = {
  visibility: boolean;
  toClose: () => void;
  buttonSubmit: () => void;
  buttonDascard: () => void;
  error: string | null;
};

export default function Popup({
  visibility,
  toClose,
  buttonSubmit,
  buttonDascard,
  error,
}: PopupType) {
  const buttonOptions = [
    { title: "Yes", handleClick: buttonSubmit },
    { title: "No", handleClick: buttonDascard },
  ];

  return (
    <Modal
      animationType='slide'
      transparent={true}
      visible={visibility}
      onRequestClose={toClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          {error ? (
            <Text style={styles.modalText}>{error}</Text>
          ) : (
            <>
              <Text style={styles.modalText}>{modalMapTitle}</Text>

              <View style={{ flexDirection: "row", gap: 20 }}>
                {buttonOptions.map((button) => (
                  <Pressable
                    onPress={toClose}
                    style={styles.button}
                    key={button.title}
                  >
                    <View style={{ flexDirection: "row" }}>
                      <Text
                        style={styles.modalText}
                        onPress={button.handleClick}
                      >
                        {button.title}
                      </Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalView: {
    flexDirection: "column",
    gap: 20,
    margin: 40,
    backgroundColor: "white",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 30,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  modalText: {
    fontFamily: Fonts.family.regular,
    fontWeight: 500,
    fontSize: Fonts.size.h6,
    textAlign: "center",
  },

  button: {
    borderRadius: 20,
    paddingHorizontal: 30,
    paddingVertical: 10,
    backgroundColor: colors.buttonColor,
  },

  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
});
