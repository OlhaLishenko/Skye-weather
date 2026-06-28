export function getDelta(
  latitude: number | null,
  radiusKm: number | undefined = 50,
) {
  if (latitude === null) {
    throw new Error("Invalid latitude");
  }
  const latitudeDelta = radiusKm / 111;
  const longitudeDelta =
    radiusKm / (111 * Math.cos(latitude * (Math.PI / 180)));

  return { latitudeDelta, longitudeDelta };
}
