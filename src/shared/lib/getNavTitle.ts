export function getNavTitle(routeName: string) {
  if (routeName === "Forecast") {
    return "Weather";
  } else if (routeName === "Map") {
    return "Map";
  } else {
    return "Saved";
  }
}
