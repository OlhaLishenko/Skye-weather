import { useAppSelector } from "@/app/store/reduxTypes";
import { HourlyTemp } from "@/shared/types/HourlyTemp";
import ErrorBlock from "@/shared/ui/Elements/ErrorBlock";
import Loader from "@/shared/ui/Elements/Loader";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import ForecastHourlyItem from "./ForecastHourlyItem";
import ForecastSliderHeader from "./ForecastSliderHeader";

export default function ForecastHourlyList() {
  const { data, error, loader } = useAppSelector((state) => state.hourlyTemp);

  return (
    <View style={styles.container}>
      <ForecastSliderHeader />
      {loader ? (
        <Loader loader={loader} />
      ) : error ? (
        <ErrorBlock message={error} />
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => String(item.id)}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={() => <View style={{ height: 100 }} />}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          renderItem={({ item }: { item: HourlyTemp }) => (
            <ForecastHourlyItem hourlyWeather={item} key={item.id} />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    gap: 10,
  },
});
