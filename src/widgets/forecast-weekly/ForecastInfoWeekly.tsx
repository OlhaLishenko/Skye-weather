import { useAppSelector } from "@/app/store/reduxTypes";
import { DayInfo } from "@/shared/types/DayInfo";
import { WeeklyTemp } from "@/shared/types/WeeklyTemp";
import React from "react";
import { FlatList, ScrollView, StyleSheet, View } from "react-native";
import ForecastWeeklyItem from "./ForecastWeeklyItem";

type ForecastInfoWeeklyType = {
  currentDay: DayInfo;
};

export default function ForecastInfoWeekly({
  currentDay,
}: ForecastInfoWeeklyType) {
  const weeklyWeatherList = useAppSelector((state) => state.weeklyTemp.data);

  return (
    <ScrollView>
      <View style={styles.container}>
        <FlatList
          data={weeklyWeatherList}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ width: 15 }} />}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          keyExtractor={(item: WeeklyTemp) => String(item.id)}
          renderItem={({ item }: { item: WeeklyTemp }) => (
            <ForecastWeeklyItem
              dayWeather={item}
              currentDay={currentDay}
              key={item.id}
            />
          )}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "flex-start",
  },
});
