export type WeatherCategory =
  | 'sunny'
  | 'clear-night'
  | 'cloudy'
  | 'rainy'
  | 'thunder'
  | 'snowy'
  | 'default';

const THUNDER_CODES = [1087, 1273, 1276, 1279, 1282];

const SNOW_CODES = [
  1066, 1069, 1072, 1114, 1117, 1210, 1213, 1216, 1219, 1222, 1225, 1237,
  1255, 1258, 1261, 1264,
];

const RAIN_CODES = [
  1063, 1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195, 1198,
  1201, 1240, 1243, 1246,
];

const CLOUD_CODES = [1003, 1006, 1009, 1030, 1135, 1147];

export function getWeatherCategory(
  code: number | null | undefined,
  isDay: boolean
): WeatherCategory {
  if (!code) return 'default';
  if (THUNDER_CODES.includes(code)) return 'thunder';
  if (SNOW_CODES.includes(code)) return 'snowy';
  if (RAIN_CODES.includes(code)) return 'rainy';
  if (CLOUD_CODES.includes(code)) return 'cloudy';
  return isDay ? 'sunny' : 'clear-night';
}
