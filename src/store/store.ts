import { configureStore, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface AppState {
  urgency: number;
  timerActive: boolean;
  focusMode: boolean;
  soundPlaying: boolean;
  
  urgencyStep: number;      // increment step for urgency per interval
  intervalMs: number;       // interval length in ms
  workDuration: number;     // work session length (number of intervals)
  breakDuration: number;    // break session length (number of intervals)
  isBreak: boolean;         // if currently in break period
  intervalCount: number;    // how many intervals elapsed in current session
}

const initialState: AppState = {
  urgency: 0.25,
  timerActive: false,
  focusMode: false,
  soundPlaying: false,

  urgencyStep: 0.02,
  intervalMs: 1000,
  workDuration: 25 * 60,   // 25 minutes based on 1 second intervals
  breakDuration: 5 * 60,   // 5 minutes
  isBreak: false,
  intervalCount: 0,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setUrgency(state, action: PayloadAction<number>) {
      state.urgency = action.payload;
    },
    setTimerActive(state, action: PayloadAction<boolean>) {
      state.timerActive = action.payload;
    },
    setFocusMode(state, action: PayloadAction<boolean>) {
      state.focusMode = action.payload;
    },
    setSoundPlaying(state, action: PayloadAction<boolean>) {
      state.soundPlaying = action.payload;
    },
    setUrgencyStep(state, action: PayloadAction<number>) {
      state.urgencyStep = action.payload;
    },
    setIntervalMs(state, action: PayloadAction<number>) {
      state.intervalMs = action.payload;
    },
    setWorkDuration(state, action: PayloadAction<number>) {
      state.workDuration = action.payload;
    },
    setBreakDuration(state, action: PayloadAction<number>) {
      state.breakDuration = action.payload;
    },
    setIsBreak(state, action: PayloadAction<boolean>) {
      state.isBreak = action.payload;
    },
    setIntervalCount(state, action: PayloadAction<number>) {
      state.intervalCount = action.payload;
    },
  },
});

export const {
  setUrgency,
  setTimerActive,
  setFocusMode,
  setSoundPlaying,
  setUrgencyStep,
  setIntervalMs,
  setWorkDuration,
  setBreakDuration,
  setIsBreak,
  setIntervalCount,
} = appSlice.actions;

const store = configureStore({
  reducer: {
    app: appSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
