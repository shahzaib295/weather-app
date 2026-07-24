import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface WeatherState {
  code: number | null;
  text: string;
  isDay: boolean;
}

const initialState: WeatherState = {
  code: null,
  text: '',
  isDay: true,
};

export const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    setWeatherCondition: (
      state,
      action: PayloadAction<{ code: number; text: string; isDay: boolean }>
    ) => {
      state.code = action.payload.code;
      state.text = action.payload.text;
      state.isDay = action.payload.isDay;
    },
  },
});

export const { setWeatherCondition } = weatherSlice.actions;

export default weatherSlice.reducer;
