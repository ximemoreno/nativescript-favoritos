import { createReducer, on } from '@ngrx/store';
import { addToReadNow, removeFromReadNow } from './actions';

export interface AppState {
  readNow: any[];
}

export const initialState: AppState = {
  readNow: []
};

export const appReducer = createReducer(
  initialState,
  on(addToReadNow, (state, { item }) => ({
    ...state,
    readNow: state.readNow.some(i => i.id === item.id) ? state.readNow : [...state.readNow, item]
  })),
  on(removeFromReadNow, (state, { id }) => ({
    ...state,
    readNow: state.readNow.filter(i => i.id !== id)
  }))
);
