import React from 'react';

import './forecast-item.css';
import { IForecastDay } from '../../interfaces/Forecast.interface.ts';

interface ForecastItemProps {
  forecast: IForecastDay;
}

const ForecastItem: React.FC<ForecastItemProps> = ({ forecast }) => {
  return (
    <div className="card forecast-card">
      <div className="forecast-day">
        {new Date(forecast.date).toLocaleString('en-US', {
          weekday: 'short',
        })}
      </div>
      <img
        src={`http:${forecast.day.condition.icon}`}
        alt={forecast.day.condition.text}
        className="forecast-icon"
      />
      <div className="forecast-condition">{forecast.day.condition.text}</div>
      <div className="forecast-temps">
        <span className="temp-max">
          <span className="temp-arrow">▲</span>
          {Math.round(forecast.day.maxtemp_c)}°
        </span>
        <span className="temp-divider" />
        <span className="temp-min">
          <span className="temp-arrow">▼</span>
          {Math.round(forecast.day.mintemp_c)}°
        </span>
      </div>
    </div>
  );
};

export default ForecastItem;
