export type Screen = {
  id: string;
  src: string;
  width: number;
  height: number;
  top: string;
  label: string;
  alt: string;
};

const screen = (id: string, width: number, height: number, top: string, label: string, alt: string): Screen => ({
  id,
  src: `/screens/${id}.webp`,
  width,
  height,
  top,
  label,
  alt,
});

export const SCREENS = {
  clear: screen("clear-faisalabad", 540, 1486, "#629dd6", "Clear day", "Weathernest showing a clear 19 degree day in Faisalabad with the companion in a light shirt"),
  rain: screen("rain-germany", 527, 1558, "#79899a", "Rain", "Weathernest showing rain in Germany with the companion holding an umbrella"),
  night: screen("night-new-york", 482, 1562, "#30364f", "Night", "Weathernest showing a cloudy night in New York with the companion in a warm coat"),
  sunset: screen("sunset-germany", 527, 1558, "#a6839f", "Sunset", "Weathernest showing a pink sunset sky over Germany"),
  week: screen("seven-day-forecast", 738, 1534, "#316654", "7-day forecast", "The 7-day forecast with daily lows, highs and rain chance"),
  details: screen("weather-details", 738, 1456, "#28636d", "Details", "Detail cards for feels like, humidity, wind, UV, pressure, visibility, cloud cover, rain and snow"),
  search: screen("city-search", 738, 1534, "#3f89d9", "City search", "City search with use my location and recent searches that can be starred"),
  settings: screen("settings", 540, 1314, "#3f88d9", "Settings", "Settings for temperature, rain, wind and time units, haptics and reduced effects"),
};

export const GALLERY: Screen[] = [
  SCREENS.clear,
  SCREENS.rain,
  SCREENS.night,
  SCREENS.sunset,
  SCREENS.week,
  SCREENS.details,
  SCREENS.search,
  SCREENS.settings,
];
