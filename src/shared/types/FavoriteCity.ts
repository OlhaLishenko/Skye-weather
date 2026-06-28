export type FavoriteCity = {
  id: string;
  cityName: string;
  country: string;
  latitude: number;
  longitude: number;
};

export type CurrentWeather = {
  temp: number;
  rainSum: number;
  cloudCover: number;
  windSpeed: number;
};

export type FavoriteCityWeather = FavoriteCity & { weather: CurrentWeather };
