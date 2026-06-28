import MapLocationView from "@/features/pick-location-on-map/ui/MapLocationView";
import React from "react";
import WeatherLayout from "../WeatherLayout";

export default function MapLocationPage() {
  return (
    <WeatherLayout title='MapLocation'>
      <MapLocationView />
    </WeatherLayout>
  );
}
