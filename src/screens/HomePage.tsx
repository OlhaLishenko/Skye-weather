import { useMemo } from "react";
import { Image, StyleSheet, View } from "react-native";
import { findForecastImage } from "../features/weather/lib/findForecastImage";
import { useHomeWeather } from "../features/weather/model/useHomeWeather";
import { colors } from "../shared/constants/colors";
import { imageContent } from "../shared/constants/imageContent";
import ErrorBlock from "../shared/ui/Elements/ErrorBlock";
import Loader from "../shared/ui/Elements/Loader";
import HomePageBackground from "../shared/ui/HomePage/HomePageBackground";
import WeatherInfo from "../shared/ui/HomePage/WeatherInfo";
import { useAppSelector } from "@/app/store/reduxTypes";
import { getCurrentDay } from "@/shared/lib/getCurrentDay";
import { tempIndicator } from "@/shared/constants/variables";
import { DayInfo } from "@/shared/types/DayInfo";
import MenuMain from "@/widgets/menu-bar/MenuMain";

export default function HomePage() {
  const {
    data: locationName,
    loader: locationNameLoader,
    error: locationError,
  } = useAppSelector((state) => state.locationName);
  const { loader: weeklyTempLoader, error: weeklyTempError } = useAppSelector(
    (state) => state.weeklyTemp,
  );
  const {
    currentTemp,
    isLoading: currentWeatherLoading,
    error: weatherError,
  } = useHomeWeather();

  const isLoadingHomePageData =
    locationNameLoader || currentWeatherLoading || weeklyTempLoader;

  const currentDay: DayInfo = useMemo(() => getCurrentDay(), []);

  return (
    <HomePageBackground>
      {isLoadingHomePageData ? (
        <Loader loader={isLoadingHomePageData} />
      ) : (
        <>
          <View style={styles.mainScreenContent}>
            <WeatherInfo
              locationName={locationName}
              locationError={locationError}
              weatherError={weatherError}
              currentTemp={currentTemp}
              title={findForecastImage(currentTemp!).title}
              tempIndicator={tempIndicator}
              currentDay={currentDay}
            />
            <View
              style={{
                flex: 1,
                position: "relative",
              }}
            >
              <Image
                source={imageContent.homePage.imageHome}
                resizeMode='contain'
              />
            </View>
          </View>

          {weeklyTempError ? (
            <ErrorBlock message={weeklyTempError} />
          ) : (
            <MenuMain currentDay={currentDay} />
          )}

          <View
            style={{
              backgroundColor: colors.bgMenu,
              height: 50,
              bottom: 0,
              alignItems: "flex-end",
            }}
          ></View>
        </>
      )}
    </HomePageBackground>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: colors.bgDark,
    minHeight: "100%",
    flexDirection: "column",
    gap: 48,
  },

  mainScreenContent: {
    flex: 1,
    flexDirection: "column",
    gap: 23,
    position: "relative",
  },
});
