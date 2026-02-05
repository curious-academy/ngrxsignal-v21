export interface Coord {
  lon: number;
  lat: number;
}

export interface Weather {
  current: {
    temperature_2m: number,
    wind_speed_10m: number
  }
}
