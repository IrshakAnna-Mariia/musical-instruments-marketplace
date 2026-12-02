import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface InstrumentsFilterState {
  category: string | null;
}

const initialState: InstrumentsFilterState = { category: null };

export const instrumentsFilterSlice = createSlice({
  name: 'instrumentsFilter',
  initialState,
  reducers: {
    categorySelected(state, action: PayloadAction<string | null>) {
      state.category = action.payload;
    },
  },
  selectors: {
    selectCategory: (state) => state.category,
  },
});

export const { categorySelected } = instrumentsFilterSlice.actions;
export const { selectCategory } = instrumentsFilterSlice.selectors;
