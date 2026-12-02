import { categorySelected, instrumentsFilterSlice } from './instrumentsFilterSlice';

const { reducer } = instrumentsFilterSlice;

describe('instrumentsFilterSlice', () => {
  it('starts with no category', () => {
    expect(reducer(undefined, { type: 'init' })).toEqual({ category: null });
  });

  it('sets and clears the category', () => {
    const selected = reducer(undefined, categorySelected('Drums'));
    expect(selected.category).toBe('Drums');
    expect(reducer(selected, categorySelected(null)).category).toBeNull();
  });
});
