import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store.ts';
import { getWeatherCategory } from '../../utils/weatherCategory.ts';
import './weather-background.css';

const CLOUD_COUNT = 6;
const RAIN_COUNT = 45;
const SNOW_COUNT = 40;
const STAR_COUNT = 70;

// Deterministic pseudo-random generator so decorative elements stay stable
// across re-renders instead of jumping around on every fetch.
const pseudoRandom = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

const buildItems = (count: number, seedOffset: number) =>
  Array.from({ length: count }).map((_, i) => ({
    left: `${pseudoRandom(i + seedOffset) * 100}%`,
    top: `${pseudoRandom(i + seedOffset + 100) * 80}%`,
    delay: `${pseudoRandom(i + seedOffset + 200) * 6}s`,
    duration: 2.5 + pseudoRandom(i + seedOffset + 300) * 4,
  }));

const WeatherBackground: React.FC = () => {
  const { code, isDay } = useSelector((state: RootState) => state.weather);
  const category = getWeatherCategory(code, isDay);

  const clouds = useMemo(() => buildItems(CLOUD_COUNT, 1), []);
  const raindrops = useMemo(() => buildItems(RAIN_COUNT, 2), []);
  const snowflakes = useMemo(() => buildItems(SNOW_COUNT, 3), []);
  const stars = useMemo(() => buildItems(STAR_COUNT, 4), []);

  const showClouds =
    category === 'cloudy' || category === 'rainy' || category === 'thunder';
  const showRain = category === 'rainy' || category === 'thunder';

  return (
    <div className={`weather-bg weather-bg--${category}`} aria-hidden="true">
      {category === 'sunny' && (
        <div className="sun">
          <div className="sun-rays" />
          <div className="sun-core" />
        </div>
      )}

      {category === 'clear-night' && (
        <>
          <div className="moon" />
          <div className="stars">
            {stars.map((s, i) => (
              <span
                key={i}
                className="star"
                style={{
                  left: s.left,
                  top: s.top,
                  animationDelay: s.delay,
                  animationDuration: `${s.duration}s`,
                }}
              />
            ))}
          </div>
        </>
      )}

      {showClouds && (
        <div className="clouds">
          {clouds.map((c, i) => {
            const size = 100 + i * 20;
            return (
              <div
                key={i}
                className="cloud"
                style={{
                  width: size,
                  height: size * 0.32,
                  top: `${6 + i * 10}%`,
                  opacity: 0.55 + pseudoRandom(i + 50) * 0.35,
                  animationDelay: c.delay,
                  animationDuration: `${28 + i * 6}s`,
                }}
              />
            );
          })}
        </div>
      )}

      {showRain && (
        <div className="rain">
          {raindrops.map((d, i) => (
            <span
              key={i}
              className="raindrop"
              style={{
                left: d.left,
                animationDelay: d.delay,
                animationDuration: `${d.duration * 0.4}s`,
              }}
            />
          ))}
        </div>
      )}

      {category === 'thunder' && <div className="lightning" />}

      {category === 'snowy' && (
        <div className="snow">
          {snowflakes.map((f, i) => (
            <span
              key={i}
              className="snowflake"
              style={{
                left: f.left,
                animationDelay: f.delay,
                animationDuration: `${f.duration * 2.2}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default WeatherBackground;
