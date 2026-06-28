export const formatTemp = (temp: number): string =>
  temp > 0 ? `+${Math.round(temp)}` : `${Math.round(temp)}`;
