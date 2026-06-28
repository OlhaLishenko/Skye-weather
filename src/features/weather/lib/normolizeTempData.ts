import { totalHoursPerDay } from "@/shared/constants/variables";
import { weekDayNames } from "@/shared/constants/weekDayNames";
import { DayInfo } from "@/shared/types/DayInfo";
import { HourlyTemp, HourlyData } from "@/shared/types/HourlyTemp";
import { WeeklyTemp } from "@/shared/types/WeeklyTemp";

export function normolizeTempData(
  initTempData: any,
  mode: "hourly" | "weekly",
  currentDay?: DayInfo,
): WeeklyTemp[] | HourlyTemp[] {
  if (mode === "weekly") {
    const formattedTempData: WeeklyTemp[] = initTempData.time.map(
      (_: any, index: number) => ({
        id: index,
        weatherType: "weekly",
        weekDay: weekDayNames[index],
        temp: Math.round(initTempData.temp[index]),
        rainSum: initTempData.rainSum[index],
        cloudCover: initTempData.cloudCover[index],
        windSpeed: initTempData.windSpeed[index],
        sunrise: initTempData.sunrise[index],
        uvIndex: initTempData.uvIndex[index],
        daylightDuration: initTempData.daylightDuration[index],
        surfacePressure: initTempData.surfacePressure[index],
        humidity: initTempData.humidity[index],
        visibility: initTempData.visibility[index],
      }),
    );

    return formattedTempData;
  }
  const startIndex = 0;
  const endIndex = totalHoursPerDay;

  const formattedData: HourlyData = {
    time: initTempData.time.slice(startIndex, endIndex),
    temp: initTempData.temp.slice(startIndex, endIndex),
    rainSum: initTempData.rainSum.slice(startIndex, endIndex),
    cloudCover: initTempData.cloudCover.slice(startIndex, endIndex),
    windSpeed: initTempData.windSpeed.slice(startIndex, endIndex),
    uvIndex: initTempData.uvIndex.slice(startIndex, endIndex),
    isDay: initTempData.isDay.slice(startIndex, endIndex),
  };

  const hourlyIterationData: HourlyTemp[] = formattedData.time.map(
    (_: any, index: number) => ({
      id: index,
      weatherType: "hourly"!,
      time: formattedData.time[index]!,
      temp: Math.round(formattedData.temp[index] ?? 0)!,
      rainSum: formattedData.rainSum[index]!,
      cloudCover: formattedData.cloudCover[index]!,
      windSpeed: formattedData.windSpeed[index]!,
      uvIndex: formattedData.uvIndex[index]!,
      isDay: formattedData.isDay[index]!,
    }),
  );

  return hourlyIterationData;
}
