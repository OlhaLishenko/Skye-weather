import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { GestureDetector } from "react-native-gesture-handler";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ForecastHourlyList from "../forecast-hourly/ForecastHourlyList";
import ForecastInfoWeekly from "../forecast-weekly/ForecastInfoWeekly";
import BottomBarControls from "./BottomBarControls";
import ForecastOptions from "./ForecastOptions";
import { useAppDispatch } from "@/app/store/reduxTypes";
import { useBottomSheet } from "@/features/weather/model/useBottomSheet";
import { fetchHourlyData } from "@/features/weather/store/hourlyTemp";
import { colors } from "@/shared/constants/colors";
import { ForecastType } from "@/shared/enums/ForecastType";
import { DayInfo } from "@/shared/types/DayInfo";

type MenuMainType = {
  currentDay: DayInfo;
};

export default function MenuMain({ currentDay }: MenuMainType) {
  const dispatch = useAppDispatch();
  const [activeForecastType, setActiveForecastType] = useState<ForecastType>(
    ForecastType.WEEKLY,
  );
  const isHourlyForecast = activeForecastType === ForecastType.HOURLY;

  useEffect(() => {
    if (!isHourlyForecast) {
      dispatch(fetchHourlyData(currentDay));
    }
  }, [isHourlyForecast, currentDay, currentDay.dayNumber, dispatch]);

  const { dragGesture, animatedStyle } = useBottomSheet();
  const insets = useSafeAreaInsets();

  return (
    <>
      <Animated.View
        style={[styles.menuDisplay, animatedStyle, { bottom: insets.bottom }]}
      >
        <LinearGradient
          colors={[colors.bgSecondary, colors.bgAccent]}
          style={{ flex: 1 }}
          start={[0.9, 0]}
          end={[-1, -1]}
        >
          <GestureDetector gesture={dragGesture}>
            <View style={styles.buttonDrag}>
              <View style={styles.dragLine} />
            </View>
          </GestureDetector>

          <ForecastOptions
            handleSetActiveForecastType={setActiveForecastType}
            activeForecastType={activeForecastType}
          />

          {isHourlyForecast ? (
            <ForecastHourlyList />
          ) : (
            <ForecastInfoWeekly currentDay={currentDay} />
          )}
        </LinearGradient>
      </Animated.View>
      <View style={[styles.bottomBarContainer, { bottom: insets.bottom }]}>
        <BottomBarControls />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  buttonDrag: {
    width: "100%",
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },

  dragLine: {
    width: 48,
    height: 8,
    borderRadius: 10,
    backgroundColor: colors.overlayDark,
  },

  menuDisplay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: "hidden",
    zIndex: 1,
  },

  bottomBarContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 2,
  },
});
