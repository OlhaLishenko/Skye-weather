import BricoladeBold from "../../assets/fonts/Bricolage_Grotesque/static/BricolageGrotesque-Bold.ttf";
import Bricolade from "../../assets/fonts/Bricolage_Grotesque/BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf";
import DMSantStatic from "../../assets/fonts/DM_Sans/static/DMSans-Medium.ttf";
import DMSantItalic from "../../assets/fonts/DM_Sans/DMSans-Italic-VariableFont_opsz,wght.ttf";
import { CommonActions } from "@react-navigation/native";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useCallback, useEffect } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useAppNavigation } from "../app/navigation/useAppNavigation";
import { colors } from "../shared/constants/colors";
import { Icons } from "../shared/constants/icons";
import { stylesVars } from "../shared/constants/stylesVariables";
import ErrorBlock from "../shared/ui/Elements/ErrorBlock";
import Loader from "../shared/ui/Elements/Loader";
import MainText from "../shared/ui/InitPage/MainText";
import { useAppDispatch, useAppSelector } from "@/app/store/reduxTypes";
import { loadCoordinates } from "@/features/weather/store/coordinatesSlice";

SplashScreen.preventAutoHideAsync();

export default function InitScreen() {
  const dispatch = useAppDispatch();
  const coordinates = useAppSelector((state) => state.coordinates);
  const navigation = useAppNavigation();

  const [loaded, error] = useFonts({
    Bricolade: Bricolade,
    BricoladeBold: BricoladeBold,
    DMSantStatic: DMSantStatic,
    DMSantItalic: DMSantItalic,
  });

  const loadAndRedirect = useCallback(async () => {
    const result = await dispatch(loadCoordinates());

    if (loadCoordinates.fulfilled.match(result)) {
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: "Home" }],
        }),
      );
    }
  }, [dispatch, navigation]);

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  useEffect(() => {
    loadAndRedirect();
  }, [loadAndRedirect]);

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <View style={styles.main}>
          {coordinates.loader && <Loader loader={coordinates.loader} />}
          <View style={styles.mainTextContainer}>
            <MainText />
            {coordinates.error && (
              <View style={styles.errorBlock}>
                <ErrorBlock message={coordinates.error} />
                <TouchableOpacity
                  style={styles.button}
                  hitSlop={10}
                  onPress={loadAndRedirect}
                >
                  <Icons.Reload width={24} height={24} />
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: stylesVars.contentPadding,
    backgroundColor: colors.bgDark,
  },

  main: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },

  mainTextContainer: {
    flexDirection: "column",
    gap: 20,
    alignSelf: "center",
  },

  button: {
    padding: 10,
    borderColor: colors.textPrimary,
    borderWidth: 0.3,
    borderRadius: stylesVars.borderRadius,
  },

  errorBlock: {
    flexDirection: "column",
    gap: 20,
    alignItems: "center",
  },
});
