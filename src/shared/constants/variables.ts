import { Dimensions } from "react-native";

export const weatherIndicators = ["Time", "Temp", "Rain", "Wind", "UV"];
export const totalHoursPerDay = 24;
export const tempIndicator = "°";
export const SCREEN_HEIGHT = Dimensions.get("window").height;
export const MIN_HEIGHT = SCREEN_HEIGHT * 0.38;
export const MAX_HEIGHT = SCREEN_HEIGHT * 0.85;
export const modalMapTitle = "Do you want to change this location?";
export const mapPageTitle =
  "📍Hold your finger on the map to select a new location";

export const FORECAST_INDICATOR_KEYS = [
  { id: "rainSum", unit: "mm" },
  { id: "windSpeed", unit: "km/h" },
  { id: "uvIndex", unit: "" },
] as const;
