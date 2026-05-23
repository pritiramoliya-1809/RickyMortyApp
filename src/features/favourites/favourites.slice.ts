import {
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';

const initialState = {
  ids: [] as number[],
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    addFavourite(state, action: PayloadAction<number>) {
      state.ids.push(action.payload);
    },

    removeFavourite(state, action: PayloadAction<number>) {
      state.ids = state.ids.filter(
        id => id !== action.payload,
      );
    },

    setFavourites(state, action: PayloadAction<number[]>) {
      state.ids = action.payload;
    },
  },
});

export const {
  addFavourite,
  removeFavourite,
  setFavourites,
} = favouritesSlice.actions;

export default favouritesSlice.reducer;